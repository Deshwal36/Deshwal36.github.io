import {
  EditorialBand,
  EditorialIntro,
  PageContents,
  editorialMetadata,
} from "../../components/EditorialPage";
import { ArchitectureExplorer } from "../../components/ArchitectureExplorer";

const title = "Asynchronous archival architecture";
const description =
  "A conceptual system that keeps archival off the transaction path and makes recovery an explicit design concern.";
export const metadata = editorialMetadata(title, description, "/architecture/");

const sections = [
  ["boundaries", "System boundaries"],
  ["handoff", "Event handoff and persistence"],
  ["recovery", "Failure and recovery"],
  ["alternatives", "Architectural alternatives"],
] as const;

export default function ArchitecturePage() {
  return (
    <main id="main-content" className="publication-page" tabIndex={-1}>
      <EditorialIntro
        label="Conceptual system design"
        title={title}
        description={description}
      >
        <a href="/work/event-driven-archival/">
          Read the professional case study ↗
        </a>
      </EditorialIntro>
      <EditorialBand>
        <section id="explorer" aria-labelledby="explorer-title">
          <h2 id="explorer-title">Explore the archival workflow</h2>
          <p className="publication-lead">
            Follow the same illustrative system through a commit, an archive
            write and a recovery window.
          </p>
          <ArchitectureExplorer location="docs" />
        </section>
      </EditorialBand>
      <EditorialBand>
        <div className="publication-reading">
          <PageContents sections={sections} label="In this architecture" />
          <div className="publication-content">
            <section id="boundaries">
              <h2>System boundaries</h2>
              <p>
                The synchronous path owns business validation and the source
                record. The asynchronous path handles archival with a separate
                progress model. Cleanup has its own eligibility check based on
                confirmed archival state.
              </p>
              <p>
                This illustrative model uses independently developed boundaries
                and generic names.
              </p>
            </section>
            <section id="handoff">
              <h2>Event handoff and persistence</h2>
              <p>
                If the source commit and message publish use separate systems, a
                durable handoff such as a transactional outbox can make an
                interrupted publication retriable. The archive worker reads
                eligible work, batches where appropriate, persists records and
                acknowledges events after durable completion.
              </p>
              <p>
                Use a stable record identity or version to make repeated
                deliveries safe. Cleanup should verify archival and retention
                eligibility, then use a conditional delete for the checked
                source version.
              </p>
            </section>
            <section id="recovery">
              <h2>Failure and recovery</h2>
              <div
                className="publication-table"
                tabIndex={0}
                role="region"
                aria-label="Illustrative failure matrix"
              >
                <table>
                  <caption>Illustrative failure matrix</caption>
                  <thead>
                    <tr>
                      <th scope="col">Failure window</th>
                      <th scope="col">Recovery behaviour</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">
                        Source committed, publication interrupted
                      </th>
                      <td>Retry the durable handoff and track its age.</td>
                    </tr>
                    <tr>
                      <th scope="row">
                        Archive written, acknowledgement interrupted
                      </th>
                      <td>
                        Allow repeat delivery and verify the existing archive
                        record.
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">Archive store unavailable</th>
                      <td>
                        Limit concurrent retries and track the backlog. Keep
                        source data eligible for later archival.
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">Source changed after eligibility</th>
                      <td>
                        Verify version and retention conditions before cleanup.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Monitor backlog age, archive write failures and the gap between
                archival confirmation and cleanup. Check those signals alongside
                worker concurrency and storage saturation.
              </p>
            </section>
            <section id="alternatives">
              <h2>Architectural alternatives</h2>
              <p>
                Inline archival can suit work where the caller needs the result
                immediately. A scheduled scan offers a simpler handoff where a
                known delay is acceptable. Event-driven work fits when the
                transaction and archive paths need independent retry, throughput
                and recovery decisions.
              </p>
            </section>
            <div className="publication-crosslinks">
              <a href="/work/event-driven-archival/">
                Transaction archival case study ↗
              </a>
              <a href="/work/asynchronous-job-scheduling/">
                Asynchronous scheduling ↗
              </a>
            </div>
          </div>
        </div>
      </EditorialBand>
    </main>
  );
}
