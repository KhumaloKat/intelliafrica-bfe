import { ContactUs } from "@/components/home/ContactUs";
import { site } from "@/lib/data";

export const metadata = {
  title: "Contact",
  description: `Contact ${site.name}.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="heading-page header-text" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h6>Building, farm, and energy</h6>
              <h2>Contact</h2>
            </div>
          </div>
        </div>
      </section>
      <ContactUs />
    </>
  );
}
