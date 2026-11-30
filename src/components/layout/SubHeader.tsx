import { contactInfo } from "@/lib/data";

export function SubHeader() {
  return (
    <div className="sub-header">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="right-icons">
              <ul>
                <li>
                  <a href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}>{contactInfo.phone}</a>
                </li>
                <li>
                  <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
