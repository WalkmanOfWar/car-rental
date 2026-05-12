package pl.dcms.masipl.service;

import com.itextpdf.text.*;
import com.itextpdf.text.pdf.*;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import pl.dcms.masipl.domain.Booking;
import pl.dcms.masipl.domain.Payment;
import pl.dcms.masipl.domain.PaymentStatus;
import pl.dcms.masipl.repository.PaymentRepository;

import java.io.IOException;
import java.math.BigDecimal;
import java.time.format.DateTimeFormatter;

@Service
@RequiredArgsConstructor
public class PdfServiceImpl implements PdfService {

    private final PaymentRepository paymentRepository;

    @Override
    public void generateInvoicePdf(Booking booking, HttpServletResponse response) {

        try {
            response.setContentType("application/pdf");
            response.setHeader("Content-Disposition",
                    "attachment; filename=invoice-" + booking.getId() + ".pdf");

            Document document = new Document(PageSize.A4, 40, 40, 40, 40);
            PdfWriter.getInstance(document, response.getOutputStream());

            document.open();

            Font titleFont = new Font(Font.FontFamily.HELVETICA, 20, Font.BOLD);
            Paragraph title = new Paragraph("RACHUNEK / INVOICE", titleFont);
            title.setAlignment(Element.ALIGN_CENTER);
            title.setSpacingAfter(20f);
            document.add(title);

            DateTimeFormatter df = DateTimeFormatter.ofPattern("yyyy-MM-dd");

            Payment payment = paymentRepository
                    .findFirstByBookingAndStatusOrderByPaidAtDesc(booking, PaymentStatus.PAID)
                    .orElse(null);

            document.add(new Paragraph("Numer rachunku: R/" + booking.getId()));
            document.add(new Paragraph("Data wystawienia: " +
                    (payment != null ? payment.getPaidAt() : "N/A")));
            document.add(Chunk.NEWLINE);

            // --- Dane stron ---
            PdfPTable parties = new PdfPTable(2);
            parties.setWidthPercentage(100);

            PdfPCell seller = new PdfPCell();
            seller.setBorder(Rectangle.NO_BORDER);
            seller.addElement(new Paragraph("SPRZEDAWCA:", bold()));
            seller.addElement(new Paragraph("CarRental Sp. z o.o."));
            seller.addElement(new Paragraph("ul. Przykładowa 1"));
            seller.addElement(new Paragraph("00-000 Warszawa"));
            seller.addElement(new Paragraph("NIP: 111-222-33-44"));

            PdfPCell buyer = new PdfPCell();
            buyer.setBorder(Rectangle.NO_BORDER);
            buyer.addElement(new Paragraph("NABYWCA:", bold()));
            buyer.addElement(new Paragraph(booking.getUser().getName()));
            buyer.addElement(new Paragraph(booking.getUser().getEmail()));
            buyer.addElement(new Paragraph(booking.getUser().getTelephone()));

            parties.addCell(seller);
            parties.addCell(buyer);

            document.add(parties);
            document.add(Chunk.NEWLINE);

            PdfPTable table = new PdfPTable(4);
            table.setWidthPercentage(100);
            table.setSpacingBefore(20f);

            addHeader(table, "Opis");
            addHeader(table, "Ilość dni");
            addHeader(table, "Cena / dzień");
            addHeader(table, "Razem");

            long days = java.time.temporal.ChronoUnit.DAYS.between(
                    booking.getPickupDate(),
                    booking.getReturnDate()
            );
            if (days <= 0) days = 1;

            BigDecimal pricePerDay = booking.getTotalPrice()
                    .divide(BigDecimal.valueOf(days), 2, BigDecimal.ROUND_HALF_UP);

            table.addCell("Wynajem: " + booking.getCar().getName());
            table.addCell(String.valueOf(days));
            table.addCell(pricePerDay + " PLN");
            table.addCell(booking.getTotalPrice() + " PLN");

            document.add(table);

            Paragraph sum = new Paragraph(
                    "Do zapłaty: " + booking.getTotalPrice() + " PLN",
                    new Font(Font.FontFamily.HELVETICA, 14, Font.BOLD)
            );
            sum.setAlignment(Element.ALIGN_RIGHT);
            sum.setSpacingBefore(20f);
            document.add(sum);

            document.close();

        } catch (DocumentException | IOException e) {
            throw new RuntimeException("Nie udało się wygenerować PDF", e);
        }
    }

    private Font bold() {
        return new Font(Font.FontFamily.HELVETICA, 12, Font.BOLD);
    }

    private void addHeader(PdfPTable table, String text) {
        PdfPCell cell = new PdfPCell(new Phrase(text, bold()));
        cell.setBackgroundColor(BaseColor.LIGHT_GRAY);
        table.addCell(cell);
    }
}
