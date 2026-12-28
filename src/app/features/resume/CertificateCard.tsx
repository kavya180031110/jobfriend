export default function CertificateCard() {
  return (
    <div>
      <div>
        Name <input type="text" name="name" required />
      </div>
      <div>
        Date <input type="date" name="date" required />
      </div>
      <div>
        Expiry Date <input type="date" name="expiryDate" />
      </div>
      <div>
        Link <input type="url" name="link" />
      </div>
    </div>
  );
}
