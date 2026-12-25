import React from "react";
import "./Three.css";
import FeeTable from "../FeeTable/FeeTable";
import ip from "./inPersonSchedule.png";
import vs from "./virtualSchedule.png";
import ab from "./AbstractBooklet.png";

export default function Three() {
  return (
    <div className="three" id="dates">
      <div className="wrapper">
        <h1>Important Dates</h1>

        <hr />

        <div className="dates-content">
          <div className="timeline">
            <ul>
              <li>
                <strong>Last Date for Abstract Submission:</strong>{" "}
                <b>
                  <s>December 15, 2026</s>{" "}
                  <mark className="new-date">January 10, 2027</mark></b>
              </li>

              <li>
                <strong>Full Paper Submission:</strong>{" "}
                <b>January 15, 2027 - February 15, 2027</b>
              </li>

              <li>
                <strong>Conference Dates:</strong>{" "}
                <b>February 18-20, 2027</b>
              </li>
            </ul>
          </div>

          <div className="schedule">
            <div className="schedule-button">
              <a
                href="https://cdn.discordapp.com/attachments/1096822198775316490/1209499048822710292/Conference_Schedule_In-person-updated.pdf?ex=65e724c4&is=65d4afc4&hm=c5640a98c469fe68c3a4df6abadc9c5ef38ec3f8d230fe329000c59e58a24deb"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={ip}
                  alt="In-Person Schedule QR Code"
                  className="qrcode"
                />
                <button type="button">In-Person Schedule</button>
              </a>
            </div>

            <div className="schedule-button">
              <a
                href="https://cdn.discordapp.com/attachments/1096822198775316490/1209502935814508616/Conference_Schedule_Virtual-updated.pdf?ex=65e72863&is=65d4b363&hm=1d79a78673a7b86163e87cd7a587c02f631fbd3d8029a00a0e390bc7f42f874e"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={vs}
                  alt="Virtual Schedule QR Code"
                  className="qrcode"
                />
                <button type="button">Virtual Schedule</button>
              </a>
            </div>

            <div className="schedule-button">
              <a
                href="https://cdn.discordapp.com/attachments/1096822198775316490/1209905708292902962/ABSTRACT_BOOKLET_SDCEE.pdf?ex=65e89f7f&is=65d62a7f&hm=a48bd40ea8a38f9440e5098c6447636df5299dee7c55ceb4373a615402ba5311"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={ab}
                  alt="Abstract Booklet QR Code"
                  className="qrcode"
                />
                <button type="button">Abstract Booklet</button>
              </a>
            </div>
          </div>
        </div>

        <div className="home-fees" id="fees">
          <h1>Registration Fee</h1>

          <hr />

          <FeeTable />

          <div className="brochure-row">
            <a
              href={`${process.env.PUBLIC_URL}/SDCEE-2027_Brochure.pdf`}
              download
              className="brochure-btn"
            >
              Download Brochure (PDF)
            </a>
          </div>
        </div>

        <div className="publication-box">
        <h1 className="publication-title" id="publication">Publication Opportunities</h1>

        <hr />

        <div className="publication">
          <p>
            <strong>Conference Proceedings:</strong> Selected contributions
            will be published in conference proceedings with an ISBN.
          </p>

          <p>
            <strong>Journal Publications:</strong> Selected high-quality papers
            may be considered for publication in the following reputed
            SCI/Scopus/WoS-indexed journals, subject to peer review and the
            respective journals' editorial policies:
          </p>

          <ul>
            <li>Indian Chemical Engineer (Impact Factor ≈ 1.2)</li>
            <li>Frontiers in Chemical Engineering (Impact Factor ≈ 4.0)</li>
            <li>Chemical Engineering &amp; Technology (Impact Factor ≈ 2.0)</li>
            <li>Next Nanotechnology (Impact Factor ≈ 3.7)</li>
            <li>Numerical Heat Transfer, Part A: Applications (Impact Factor ≈ 3.8)</li>
            <li>Chemical Engineering and Processing: Process Intensification (Impact Factor ≈ 4.2)</li>
            <li>Journal of Nano Technology (Impact Factor ≈ 3.1)</li>
          </ul>

          <p>
            <strong>Note:</strong> Article Processing Charges (APCs), if
            applicable, will be borne by the authors.
          </p>
        </div>
        </div>
      </div>
    </div>
  );
}
