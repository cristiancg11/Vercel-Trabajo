
public class PaymentFactory {
    public static Object getPaymentAdapter(String type, String cardNumber) {
        if (type.equalsIgnoreCase("paypal")) {
            return new PayPalAdapter(new PayPal());
        } else if (type.equalsIgnoreCase("mastercard")) {
            return new MastercardAdapter(new Mastercard(), cardNumber);
        } else {
            throw new IllegalArgumentException("❌ Unsupported payment method: " + type);
        }
    }
}

