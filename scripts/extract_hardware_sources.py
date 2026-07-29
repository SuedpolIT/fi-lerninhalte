from __future__ import annotations

import json
import re
import sys
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

from docx import Document
from openpyxl import load_workbook
from pypdf import PdfReader


SOURCE_ROOT = Path(
    r"E:\Dokumente\Arbeit\Suedpol-iT\Schulungen_IBB\Schulungsmaterial"
    r"\ITT-PC_Zusammenfassung_Neu\ITT-PC (Mark Braun)"
)
OUTPUT = Path("tmp/hardware-audit/source-corpus.json")
SUPPORTED = {".pdf", ".docx", ".odt", ".xlsx", ".png"}


def clean(text: str) -> str:
    text = text.replace("\x00", "")
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def pdf_text(path: Path) -> tuple[str, dict]:
    reader = PdfReader(path)
    pages = [(page.extract_text() or "") for page in reader.pages]
    return clean("\n\n".join(pages)), {"pages": len(reader.pages)}


def docx_text(path: Path) -> tuple[str, dict]:
    document = Document(path)
    blocks = [p.text for p in document.paragraphs if p.text.strip()]
    for table in document.tables:
        for row in table.rows:
            blocks.append(" | ".join(cell.text.strip() for cell in row.cells))
    return clean("\n".join(blocks)), {
        "paragraphs": len(document.paragraphs),
        "tables": len(document.tables),
    }


def odt_text(path: Path) -> tuple[str, dict]:
    with zipfile.ZipFile(path) as archive:
        root = ET.fromstring(archive.read("content.xml"))
    text_nodes = []
    for node in root.iter():
        tag = node.tag.rsplit("}", 1)[-1]
        if tag in {"p", "h", "list-item", "table-cell"}:
            value = "".join(node.itertext()).strip()
            if value:
                text_nodes.append(value)
    return clean("\n".join(text_nodes)), {"blocks": len(text_nodes)}


def xlsx_text(path: Path) -> tuple[str, dict]:
    workbook = load_workbook(path, data_only=False, read_only=True)
    lines = []
    cells = 0
    for worksheet in workbook.worksheets:
        lines.append(f"# Tabellenblatt: {worksheet.title}")
        for row in worksheet.iter_rows():
            values = [str(cell.value).strip() for cell in row if cell.value is not None]
            if values:
                cells += len(values)
                lines.append(" | ".join(values))
    return clean("\n".join(lines)), {"sheets": len(workbook.worksheets), "cells": cells}


def extract(path: Path) -> tuple[str, dict]:
    if path.suffix.lower() == ".pdf":
        return pdf_text(path)
    if path.suffix.lower() == ".docx":
        return docx_text(path)
    if path.suffix.lower() == ".odt":
        return odt_text(path)
    if path.suffix.lower() == ".xlsx":
        return xlsx_text(path)
    return "", {"visual_review_required": True}


def main() -> int:
    if not SOURCE_ROOT.exists():
        print(f"Source root not found: {SOURCE_ROOT}", file=sys.stderr)
        return 1

    records = []
    for path in sorted(SOURCE_ROOT.rglob("*"), key=lambda item: str(item).casefold()):
        if not path.is_file() or path.suffix.lower() not in SUPPORTED:
            continue
        relative = path.relative_to(SOURCE_ROOT).as_posix()
        try:
            text, metadata = extract(path)
            records.append(
                {
                    "sourcePath": relative,
                    "sourceType": path.suffix[1:].upper(),
                    "sizeBytes": path.stat().st_size,
                    "textLength": len(text),
                    "text": text,
                    "metadata": metadata,
                    "error": None,
                }
            )
        except Exception as exc:
            records.append(
                {
                    "sourcePath": relative,
                    "sourceType": path.suffix[1:].upper(),
                    "sizeBytes": path.stat().st_size,
                    "textLength": 0,
                    "text": "",
                    "metadata": {},
                    "error": f"{type(exc).__name__}: {exc}",
                }
            )

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(json.dumps(records, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps({
        "files": len(records),
        "errors": sum(bool(record["error"]) for record in records),
        "empty": sum(not record["text"] for record in records),
        "characters": sum(record["textLength"] for record in records),
        "output": str(OUTPUT),
    }, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
