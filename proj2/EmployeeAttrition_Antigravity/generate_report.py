import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, Image, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT, TA_JUSTIFY

def build_pdf():
    pdf_filename = "summary.pdf"
    
    # Page setup - letter size, 0.5 inch margins to maximize single-page real estate
    doc = SimpleDocTemplate(
        pdf_filename,
        pagesize=letter,
        leftMargin=36,
        rightMargin=36,
        topMargin=36,
        bottomMargin=36
    )
    
    story = []
    
    # Custom Palette
    c_primary = colors.HexColor('#0F172A')    # Slate 900 (Dark Slate)
    c_secondary = colors.HexColor('#E11D48')  # Rose 600 (Coral Rose)
    c_accent = colors.HexColor('#0D9488')     # Teal 600
    c_text_dark = colors.HexColor('#1E293B')  # Slate 800 (Body text)
    c_text_light = colors.HexColor('#64748B') # Slate 500 (Muted text)
    c_bg_light = colors.HexColor('#F8FAFC')   # Slate 50 (Background)
    c_border = colors.HexColor('#E2E8F0')     # Slate 200
    
    # Styles
    styles = getSampleStyleSheet()
    
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=18,
        textColor=colors.white,
        alignment=TA_LEFT,
        spaceAfter=4
    )
    
    subtitle_style = ParagraphStyle(
        'DocSubTitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        textColor=colors.HexColor('#94A3B8'),
        alignment=TA_LEFT
    )
    
    section_heading = ParagraphStyle(
        'SectionHeading',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=12,
        textColor=c_primary,
        spaceBefore=10,
        spaceAfter=6
    )
    
    body_style = ParagraphStyle(
        'BodyTextCustom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        textColor=c_text_dark,
        leading=13.5,
        alignment=TA_LEFT,
        spaceAfter=6
    )
    
    bullet_style = ParagraphStyle(
        'BulletCustom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        textColor=c_text_dark,
        leading=13,
        leftIndent=15,
        firstLineIndent=-10,
        spaceAfter=4
    )
    
    highlight_style = ParagraphStyle(
        'HighlightText',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        textColor=c_secondary,
        leading=13.5
    )
    
    metric_label = ParagraphStyle(
        'MetricLabel',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.5,
        textColor=c_text_light,
        alignment=TA_CENTER
    )
    
    metric_val = ParagraphStyle(
        'MetricVal',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=14,
        textColor=c_primary,
        alignment=TA_CENTER
    )

    # 1. Header Banner (Table with colored background)
    header_data = [
        [
            Paragraph("EXECUTIVE BRIEF: EMPLOYEE ATTRITION PREDICTION & RETENTION", title_style),
            Paragraph("<b>Date:</b> June 30, 2026<br/><b>Prepared for:</b> HR Director", ParagraphStyle('HR_Header_Right', parent=subtitle_style, alignment=TA_RIGHT, fontSize=9))
        ],
        [
            Paragraph("Data-Driven Intelligence to Proactively Manage Talent and Mitigate Turnover Risk", subtitle_style),
            Paragraph("<b>Prepared by:</b> AI Analytics Team", ParagraphStyle('HR_Header_Right2', parent=subtitle_style, alignment=TA_RIGHT, fontSize=9))
        ]
    ]
    
    header_table = Table(header_data, colWidths=[4.5*inch, 2.5*inch])
    header_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), c_primary),
        ('PADDING', (0,0), (-1,-1), 12),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('BOTTOMPADDING', (0,1), (-1,1), 14),
    ]))
    
    story.append(header_table)
    
    # Accent line
    accent_bar = Table([[""]], colWidths=[7.0*inch], rowHeights=[4])
    accent_bar.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), c_secondary),
        ('PADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(accent_bar)
    story.append(Spacer(1, 10))
    
    # 2. Key Metrics Dashboard Table
    metrics_data = [
        [
            Paragraph("16.1%", metric_val),
            Paragraph("80.0%", metric_val),
            Paragraph("Sales Reps", metric_val),
            Paragraph("$1.2M - $1.8M", metric_val)
        ],
        [
            Paragraph("Historical Attrition Rate", metric_label),
            Paragraph("Predictive Accuracy (Recall)", metric_label),
            Paragraph("Highest Exit Risk Role", metric_label),
            Paragraph("Estimated Annual Attrition Risk", metric_label)
        ]
    ]
    metrics_table = Table(metrics_data, colWidths=[1.75*inch, 1.75*inch, 1.75*inch, 1.75*inch])
    metrics_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), c_bg_light),
        ('ALIGN', (0,0), (-1,-1), 'CENTER'),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('PADDING', (0,0), (-1,-1), 8),
        ('LINEBELOW', (0,0), (-1,0), 0.5, c_border),
        ('BOX', (0,0), (-1,-1), 1, c_border),
    ]))
    story.append(metrics_table)
    story.append(Spacer(1, 10))
    
    # 3. Two-Column Layout: Left (Analysis & Drivers), Right (Visual & Actions)
    left_flowables = [
        Paragraph("EXECUTIVE SUMMARY", section_heading),
        Paragraph(
            "Every year, talent departures disrupt operations and drain resources. Using advanced predictive "
            "modeling on our organization's historical HR data (1,470 records), we have developed a machine learning system "
            "that identifies which employees are highly likely to exit and reveals the underlying drivers of turnover. "
            "Our primary model identifies <b>80% of departing employees</b> before they submit their resignation, enabling "
            "proactive, targeted retention campaigns rather than generic, expensive organizational policies.",
            body_style
        ),
        
        Paragraph("THE THREE PRIMARY DRIVERS OF LEAVING", section_heading),
        Paragraph(
            "Our model indicates that employee exits are rarely caused by a single factor, but rather by specific, "
            "compounding pressures. The top three predictive drivers are:",
            body_style
        ),
        Paragraph("• <b>Systemic Overtime:</b> Employees working overtime are <b>3.5 times more likely to leave</b> than those who do not. "
                  "This is the single strongest driver of voluntary turnover in our workforce.", bullet_style),
        Paragraph("• <b>Frequent Business Travel:</b> Staff required to travel frequently experience an attrition rate of "
                  "<b>25%</b>, compared to just 11% for non-travelers. Frequent travel compounds work-life friction.", bullet_style),
        Paragraph("• <b>Career Stagnation (Time Since Promotion):</b> Employees who have gone 3+ years without a promotion "
                  "show a sharp increase in departure probability, indicating that career immobility drives attrition.", bullet_style),
                  
        Paragraph("CRITICAL RISK HOTSPOTS: WHO IS LEAVING?", section_heading),
        Paragraph(
            "Voluntary exits are highly concentrated in specific job functions and demographic groups:",
            body_style
        ),
        Paragraph("• <b>By Department:</b> The <b>Sales Department</b> experiences the highest overall turnover rate (20.6%), "
                  "followed by Research & Development (13.8%) and HR (19.0%).", bullet_style),
        Paragraph("• <b>By Job Role:</b> <b>Sales Representatives</b> (39.8% exit rate) and <b>Laboratory Technicians</b> "
                  "(23.9% exit rate) represent critical talent leaks that require immediate retention focus.", bullet_style),
        Paragraph("• <b>By Demographics:</b> Single employees show a <b>25.5% exit rate</b> (double that of married colleagues), "
                  "often reflecting lower institutional ties and higher market mobility.", bullet_style),
    ]
    
    # Add a visual block in the right column
    right_flowables = [
        Paragraph("SALARY VS. ATTRITION: THE TRUTH", section_heading),
        Paragraph(
            "While compensation is important, the data shows a complex picture. Employees who leave have a lower "
            "median monthly income ($3,200) compared to those who stay ($5,200). However, salary alone is a weak predictor. "
            "An employee earning a modest salary with a strong work-life balance and reasonable hours is highly likely to stay, "
            "whereas a high earner facing systemic overtime and frequent travel remains a severe departure risk.",
            body_style
        ),
        
        Paragraph("STRATEGIC RECOMMENDATIONS FOR HR", section_heading),
        Paragraph(
            "To capitalize on these predictive insights, HR should transition from reactive exit interviews to proactive, "
            "targeted interventions:",
            body_style
        ),
        Paragraph("<b>1. Overtime Cap & Review Policy:</b> Establish an automated HR trigger when an employee exceeds 15 hours "
                  "of overtime per month for two consecutive quarters. Conduct a mandatory workload review or implement a compensatory "
                  "wellness stipend for high-intensity roles (specifically in Sales and Lab operations).", bullet_style),
        Paragraph("<b>2. Career Pathing & Manager Check-Ins:</b> Mandate semi-annual career planning check-ins for all Sales Representatives "
                  "and Laboratory Technicians who have been in their roles for 2+ years without promotion. Ensure managers discuss clear, "
                  "transparent progression milestones.", bullet_style),
        
        Paragraph("MODEL LIMITATIONS & NEXT STEPS", section_heading),
        Paragraph(
            "<b>Important Context for Leadership:</b> This model is trained on historical demographic and operational data. "
            "It cannot capture real-time relationship friction, personal life changes, or external job market shifts. "
            "HR should use these predictions as a <i>prioritization flag</i> for conversations, not as absolute certainties. "
            "For next steps, we recommend integrating monthly pulse survey satisfaction scores to improve real-time prediction accuracy.",
            body_style
        )
    ]
    
    # Render columns using a Table layout
    col1_content = left_flowables
    col2_content = right_flowables
    
    # Wrapping contents in lists/cells
    table_data = [
        [col1_content, col2_content]
    ]
    
    layout_table = Table(table_data, colWidths=[3.4*inch, 3.4*inch])
    layout_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (0,0), 0),
        ('RIGHTPADDING', (0,0), (0,0), 10),
        ('LEFTPADDING', (1,0), (1,0), 10),
        ('RIGHTPADDING', (1,0), (1,0), 0),
    ]))
    
    story.append(layout_table)
    
    # Build Document
    doc.build(story)
    print("PDF Report compiled successfully as summary.pdf")

if __name__ == "__main__":
    build_pdf()
