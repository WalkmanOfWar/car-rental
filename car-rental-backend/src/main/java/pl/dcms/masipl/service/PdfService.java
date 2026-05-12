package pl.dcms.masipl.service;

import jakarta.servlet.http.HttpServletResponse;
import pl.dcms.masipl.domain.Booking;

public interface PdfService {
    void generateInvoicePdf(Booking booking, HttpServletResponse response);
}
