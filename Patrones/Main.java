
class PayPal {
    public void processPayPalPayment(double amount, String user) {
        System.out.println("Payment of $" + amount + " processed with PayPal for " + user);
    }
}

class PayPalAdapter {
    private PayPal paypal;

    public PayPalAdapter(PayPal paypal) {
        this.paypal = paypal;
    }

    public void processPayment(double amount, String user) {
        paypal.processPayPalPayment(amount, user);
    }
}

class Mastercard {
    public void payWithMastercard(String cardNumber, double totalAmount) {
        System.out.println("💳 Payment of $" + totalAmount + " processed with Mastercard for card " + cardNumber);
    }
}

class MastercardAdapter {
    private Mastercard mastercard;
    private String cardNumber;

    public MastercardAdapter(Mastercard mastercard, String cardNumber) {
        this.mastercard = mastercard;
        this.cardNumber = cardNumber;
    }

    public void processPayment(double amount, String user) {
        mastercard.payWithMastercard(cardNumber, amount);
    }
}
public class Main {
    public static void main(String[] args) {
        double paymentAmount = 250.0;
        String customer = "cristian@example.com";
        String customerCard = "9876-5432-1098-7654"; // Customer's Mastercard card

        // 🔹 Payment with PayPal using Factory
        PayPalAdapter paypalAdapter = (PayPalAdapter) PaymentFactory.getPaymentAdapter("paypal", null);
        System.out.println("🔹 Processing payment with PayPal...");
        paypalAdapter.processPayment(paymentAmount, customer);

        // 🔹 Payment with Mastercard using Factory
        MastercardAdapter mastercardAdapter = (MastercardAdapter) PaymentFactory.getPaymentAdapter("mastercard", customerCard);
        System.out.println("🔹 Processing payment with Mastercard...");
        mastercardAdapter.processPayment(paymentAmount, customer);
    }
}

