 class Inventory {
    public void checkInventory(String product) {
        System.out.println("Cheking inventory for" + product);

    }
}

class Payments {
    public void processPayments(System product, int quantity, String card) {
        System.out.println("Processing payment for" + quantity +
                " units of" + product + " with card" + card);
    }

}

class Shipping {
    public void shipProduct(String product, String address) {
        System.out.println("Shipping" + product +
                " to address " + address);
    }
}

class  OnlineStoreFacade {
    private Inventory inventory;
    private Payments payments;
    private Shipping shipping;

    public OnlineStoreFacade() {
        this.inventory = new Inventory();
        this.payments = new Payments();
        this.shipping = new Shipping();

    }

    public void makePurchase(String product, int quntity, String card, String address){

        inventory.checkInventory(product);
        payments.processPayments(product, quntity, card);
        shipping.shipProduct(product, address);
        System.out.println("Purchase completed sucecessfully");

    }

    public class Main {
        public static void main(String[] args) {
            OnlineStoreFacade storeFacade = new OnlineStoreFacade();
            storeFacade.makePurchase("laptop", 2,
                    "1234-5678-9101-1121", "123 Main Street");
        }
}

