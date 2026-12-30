#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""Generate CV template + filled example (.docx) for SAIL Academy Pare.

Usage:  python marketing/src/make-cv-docx.py
Output: src/downloads/template-cv-kru-kapal-pesiar.docx
        src/downloads/contoh-cv-kru-kapal-pesiar.docx
"""
import os
from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_TAB_ALIGNMENT
from docx.enum.table import WD_ROW_HEIGHT_RULE
from docx.enum.table import WD_ALIGN_VERTICAL
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT_DIR = os.path.join(ROOT, "src", "downloads")

NAVY = RGBColor(0x0A, 0x1B, 0x2C)
MUTED = RGBColor(0x4A, 0x5A, 0x6A)
CONTENT_W = Cm(17.8)  # 21cm page - 1.6cm margins each side

# --------------------------------------------------------------------------
# Data
# --------------------------------------------------------------------------
TEMPLATE = {
    "name": "[FULL NAME]",
    "contact": [
        "[City], [Province], Indonesia",
        "WhatsApp [+62 8xx-xxxx-xxxx]  ·  Email [name@email.com]",
        "Date of birth [DD Month YYYY]  ·  Nationality [Indonesian]  ·  [Marital status]",
    ],
    "profile": "[Two or three sentences: who you are, your hospitality experience, the position you are applying for, and one strength. Example: Hospitality graduate with one year experience as a waitress in a hotel restaurant. Applying for Food & Beverage Service on board a cruise ship. Used to serving 40\u201360 guests per shift and speaking English with foreign guests.]",
    "experience": [
        {
            "title": "[Job title] \u2014 [Company], [City]",
            "date": "[Month YYYY \u2013 Month YYYY]",
            "bullets": [
                "[Main duty: area you handled, number of guests or covers per shift]",
                "[How you served guests: language used, order taking, complaints]",
                "[Result or responsibility: trained new staff, opening or closing, stock]",
            ],
        },
        {
            "title": "[Job title] \u2014 [Company], [City]",
            "date": "[Month YYYY \u2013 Month YYYY]",
            "bullets": [
                "[Main duty]",
                "[How you served guests or helped the team]",
            ],
        },
    ],
    "education": [
        {
            "title": "[School name], [City]",
            "date": "[Year \u2013 Year]",
            "bullets": ["[Major or programme, final score if you want to show it]"],
        }
    ],
    "certifications": [
        "[Basic Safety Training (BST/STCW) \u2014 institution, year or in progress]",
        "[Seaman book \u2014 Kantor Kesyahbandaran dan Otoritas Pelabuhan, year]",
        "[English for guest service \u2014 SAIL Academy Pare, year]",
        "[Other short course: food safety, first aid, barista]",
    ],
    "skills": [
        "Guest service: [table setting, order taking, tray service, complaint handling]",
        "Languages: Indonesian (native), English ([intermediate])",
        "Computer: [Microsoft Office, POS system]",
        "Personal: [punctual, team player, comfortable with long shifts]",
    ],
    "references": "Available on request. [If you list a referee: name, position, company, phone or email \u2014 ask permission first.]",
    "photo_note": "[FOTO]",
    "photo_note2": "3x4",
}

EXAMPLE = {
    "name": "RINA KUSUMAWATI",
    "contact": [
        "Surabaya, East Java, Indonesia",
        "WhatsApp +62 812-3456-7890  ·  Email rina.kusumawati@email.com",
        "Date of birth 14 March 2003  ·  Nationality Indonesian  ·  Single",
    ],
    "profile": "SMK graduate with one year experience as a waitress in a hotel restaurant in Surabaya. Applying for Food & Beverage Service on board a cruise ship. Used to serving 40\u201360 guests per shift, taking orders in English, and staying calm during busy dinner service.",
    "experience": [
        {
            "title": "Waitress \u2014 Hotel Grand Nusantara, Surabaya",
            "date": "April 2025 \u2013 Present",
            "bullets": [
                "Serve 40\u201360 guests per shift in the main restaurant, from greeting to table clearance.",
                "Take food and beverage orders in English for foreign guests and confirm special requests.",
                "Handle guest complaints about slow service or wrong orders and report them to the supervisor.",
                "Follow hygiene and grooming standards every shift.",
            ],
        },
        {
            "title": "Waitress, part-time \u2014 Kafe Kopi Pahlawan, Surabaya",
            "date": "January 2024 \u2013 March 2025",
            "bullets": [
                "Prepared the dining area before opening and served 20\u201330 guests per day.",
                "Trained two new part-time staff on the menu and the ordering system.",
            ],
        },
    ],
    "education": [
        {
            "title": "SMK Negeri 1 Surabaya",
            "date": "2022 \u2013 2025",
            "bullets": ["Hospitality programme, final examination score 84."],
        }
    ],
    "certifications": [
        "Basic Safety Training (BST/STCW) \u2014 in progress, January 2027",
        "Bahasa Inggris Layanan Tamu, Tahap 1 \u2014 SAIL Academy Pare, 2026",
        "Food Safety and Hygiene \u2014 2025",
    ],
    "skills": [
        "Guest service: table setting, order taking, tray service, complaint handling",
        "Languages: Indonesian (native), English (intermediate \u2014 daily guest conversation)",
        "Computer: Microsoft Office, restaurant POS system",
        "Personal: punctual, team player, comfortable with long shifts",
    ],
    "references": "Available on request.",
    "photo_note": "FOTO",
    "photo_note2": "3x4",
}


# --------------------------------------------------------------------------
# Helpers
# --------------------------------------------------------------------------
def set_cell_borders(cell, color="B9C4CF", sz="6"):
    tcPr = cell._tc.get_or_add_tcPr()
    borders = OxmlElement("w:tcBorders")
    for edge in ("top", "left", "bottom", "right"):
        el = OxmlElement("w:" + edge)
        el.set(qn("w:val"), "single")
        el.set(qn("w:sz"), sz)
        el.set(qn("w:space"), "0")
        el.set(qn("w:color"), color)
        borders.append(el)
    tcPr.append(borders)


def clear_table_borders(table):
    tbl = table._tbl
    tblPr = tbl.tblPr
    borders = OxmlElement("w:tblBorders")
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        el = OxmlElement("w:" + edge)
        el.set(qn("w:val"), "nil")
        borders.append(el)
    tblPr.append(borders)


def bottom_border(paragraph, color="0A1B2C", sz="6"):
    pPr = paragraph._p.get_or_add_pPr()
    pBdr = OxmlElement("w:pBdr")
    bottom = OxmlElement("w:bottom")
    bottom.set(qn("w:val"), "single")
    bottom.set(qn("w:sz"), sz)
    bottom.set(qn("w:space"), "2")
    bottom.set(qn("w:color"), color)
    pBdr.append(bottom)
    pPr.append(pBdr)


def cell_paragraph(cell, text, first=False, bold=False, size=10, color=None, space_after=0):
    p = cell.paragraphs[0] if first else cell.add_paragraph()
    pf = p.paragraph_format
    pf.space_before = Pt(0)
    pf.space_after = Pt(space_after)
    pf.line_spacing = 1.08
    run = p.add_run(text)
    run.bold = bold
    run.font.size = Pt(size)
    if color is not None:
        run.font.color.rgb = color
    return p


def heading(doc, text):
    p = doc.add_paragraph()
    pf = p.paragraph_format
    pf.space_before = Pt(9)
    pf.space_after = Pt(3)
    pf.keep_with_next = True
    run = p.add_run(text.upper())
    run.bold = True
    run.font.size = Pt(10.5)
    run.font.color.rgb = NAVY
    bottom_border(p)
    return p


def bullet(doc, text, space_after=1.5):
    p = doc.add_paragraph(style="List Bullet")
    pf = p.paragraph_format
    pf.space_before = Pt(0)
    pf.space_after = Pt(space_after)
    pf.line_spacing = 1.08
    pf.left_indent = Cm(0.5)
    pf.first_line_indent = Cm(-0.35)
    run = p.add_run(text)
    run.font.size = Pt(10)
    return p


def entry(doc, title, date, first=False):
    p = doc.add_paragraph()
    pf = p.paragraph_format
    pf.space_before = Pt(0 if first else 5)
    pf.space_after = Pt(1)
    pf.keep_with_next = True
    pf.tab_stops.add_tab_stop(CONTENT_W, WD_TAB_ALIGNMENT.RIGHT)
    r1 = p.add_run(title)
    r1.bold = True
    r1.font.size = Pt(10)
    p.add_run("\t")
    r2 = p.add_run(date)
    r2.font.size = Pt(9)
    r2.font.color.rgb = MUTED
    return p


def body_text(doc, text):
    p = doc.add_paragraph()
    pf = p.paragraph_format
    pf.space_before = Pt(0)
    pf.space_after = Pt(1)
    pf.line_spacing = 1.08
    run = p.add_run(text)
    run.font.size = Pt(10)
    return p


# --------------------------------------------------------------------------
# Builder
# --------------------------------------------------------------------------
def build(data, out_name, title):
    doc = Document()

    # page setup
    sec = doc.sections[0]
    sec.page_width = Cm(21)
    sec.page_height = Cm(29.7)
    sec.top_margin = Cm(1.4)
    sec.bottom_margin = Cm(1.2)
    sec.left_margin = Cm(1.6)
    sec.right_margin = Cm(1.6)

    # base font
    normal = doc.styles["Normal"]
    normal.font.name = "Arial"
    normal.font.size = Pt(10)
    normal.element.rPr.rFonts.set(qn("w:eastAsia"), "Arial")
    normal.paragraph_format.space_after = Pt(0)
    normal.paragraph_format.line_spacing = 1.08

    # header table: identity on the left, photo box on the right
    table = doc.add_table(rows=1, cols=2)
    table.autofit = False
    clear_table_borders(table)
    row = table.rows[0]
    row.height = Cm(4.0)
    row.height_rule = WD_ROW_HEIGHT_RULE.AT_LEAST
    left, right = row.cells
    left.width = Cm(14.6)
    right.width = Cm(3.2)

    p = left.paragraphs[0]
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(2)
    run = p.add_run(data["name"])
    run.bold = True
    run.font.size = Pt(22)
    run.font.color.rgb = NAVY
    for i, line in enumerate(data["contact"]):
        cell_paragraph(left, line, size=9, color=MUTED)

    right.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
    set_cell_borders(right)
    cell_paragraph(right, data["photo_note"], first=True, bold=True, size=8, color=MUTED, space_after=0).alignment = WD_ALIGN_PARAGRAPH.CENTER
    cell_paragraph(right, data["photo_note2"], size=8, color=MUTED).alignment = WD_ALIGN_PARAGRAPH.CENTER

    # profile
    heading(doc, "Profile")
    body_text(doc, data["profile"])

    # experience
    heading(doc, "Work Experience")
    for i, job in enumerate(data["experience"]):
        entry(doc, job["title"], job["date"], first=(i == 0))
        for b in job["bullets"]:
            bullet(doc, b)

    # education
    heading(doc, "Education")
    for i, edu in enumerate(data["education"]):
        entry(doc, edu["title"], edu["date"], first=(i == 0))
        for b in edu["bullets"]:
            bullet(doc, b)

    # certifications
    heading(doc, "Certifications")
    for c in data["certifications"]:
        bullet(doc, c)

    # skills
    heading(doc, "Skills")
    for s in data["skills"]:
        bullet(doc, s)

    # references
    heading(doc, "References")
    body_text(doc, data["references"])

    # document properties
    doc.core_properties.title = title
    doc.core_properties.author = "SAIL Academy Pare"
    doc.core_properties.comments = "sail.englishbooster.id"

    out_path = os.path.join(OUT_DIR, out_name)
    doc.save(out_path)
    print("wrote", out_path, os.path.getsize(out_path), "bytes")


if __name__ == "__main__":
    build(TEMPLATE, "template-cv-kru-kapal-pesiar.docx", "Template CV Kru Kapal Pesiar")
    build(EXAMPLE, "contoh-cv-kru-kapal-pesiar.docx", "Contoh CV Kru Kapal Pesiar")
