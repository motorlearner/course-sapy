from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas

c = canvas.Canvas("example.pdf", pagesize=A4)
c.drawString(100, 750, "Hello PDF!")
c.drawString(100, 730, "This is generated from Python.")
c.save()