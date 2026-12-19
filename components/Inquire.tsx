import InquiryForm from "./InquiryForm";

export default function Inquire({ as: Heading = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section className="inquire" id="inquire">
      <div>
        <Heading className="display">Let’s make <br />some photos</Heading>
        <p className="lede">Tell me who you are, what you’re celebrating and where you’re dreaming of. Half-formed ideas are welcome.</p>
      </div>
      <InquiryForm />
    </section>
  );
}
