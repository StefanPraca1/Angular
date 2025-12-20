package projektlab13.people_api.model;



import jakarta.persistence.Embeddable;

@Embeddable
public class AddressEmbeddable {

    private String city;
    private String street;
    private String postCode;

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getStreet() { return street; }
    public void setStreet(String street) { this.street = street; }

    public String getPostCode() { return postCode; }
    public void setPostCode(String postCode) { this.postCode = postCode; }
}

