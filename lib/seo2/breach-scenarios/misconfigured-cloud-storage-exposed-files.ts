import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "misconfigured-cloud-storage-exposed-files",
  label: "Exposed cloud storage files",
  title: "Exposed Cloud Storage Files: Who Accessed Them?",
  metaDescription: "A storage bucket or public link exposed customer files. How to close it, remove search results, read access logs and decide whether the breach is notifiable.",
  h1: "Customer files were exposed by a public link or open cloud storage",
  intro: [
    "Files exposed through a public storage bucket, an open shared folder or an anyone-with-the-link setting are a data breach risk even if nobody is known to have taken anything. The hard question is not how it happened, which is usually a permission setting, but whether anyone outside your business actually opened the files. The answer lives in logs, and many cloud services do not keep the useful ones unless you switched them on beforehand.",
    "This page works through the order of operations: close the exposure, remove search engine copies, collect the evidence of access, and then apply the Privacy Act test to what you can and cannot prove. It also explains what to do when the logs turn out to be empty.",
  ],
  sections: [
    {
      h2: "Close the door, but keep the evidence",
      body: [
        "Change the permission first: make the bucket or folder private, revoke public links and remove broad sharing such as anyone in the organisation. Do not delete the files or the storage account, since the files and the settings history are your evidence of what was exposed. Note the time you closed access.",
        "Then work out how long the files were open. Look at the change history or the administrator audit log for the date the setting was changed or the share was created. A bucket that was public for two hours is a different problem from one that was public for two years.",
      ],
    },
    {
      h2: "Remove search engine copies",
      body: [
        "Files behind a public link can be found by search engines and by automated scanners that look for open storage. If your pages or documents appear in search results, Google's documentation says to remove or update the content, password-protect the page, or add a noindex tag, and that the Removals tool can hide a page hosted on your site from results within a day. The requests last about six months, so the underlying fix still has to be made.",
        "The same documentation warns against using robots.txt to block a page you want removed. For content on a site you do not own, such as a copy someone else republished, use Google's separate route for removing personal information. Search for distinctive filenames from the exposed files and record what you find.",
      ],
    },
    {
      h2: "Establish who accessed the files",
      body: [
        "What you can prove depends on what was logging at the time. For Amazon S3, AWS recommends CloudTrail for logging bucket and object actions, and describes server access logging as the other option. CloudTrail does not log data events by default, so object-level reads are only there if someone enabled them. The AWS documentation says CloudTrail does include requests made by anonymous users. Server access logs record requests, and are delivered within a few hours.",
        "For Azure Blob Storage, resource logs are not collected and stored until you create a diagnostic setting and route them somewhere. Once that exists, Microsoft's documentation says successful anonymous requests are logged, and its sample query lists requests with an anonymous authentication type. Other platforms have equivalents, so find your provider's audit and access log documentation before you conclude nothing was recorded.",
        "Read the logs for requests from addresses you do not recognise, bulk listing and download patterns, and user agents of scanning tools. A request from a search engine crawler and a request from a person downloading everything are different facts, and each belongs in your assessment.",
      ],
      table: {
        caption: "What the evidence can and cannot tell you",
        head: ["Evidence position", "What you can say", "Typical treatment"],
        rows: [
          ["Logs on, no outside requests", "Nobody outside accessed the files in that period", "Strong support that harm is not likely; record the log range"],
          ["Logs on, outside downloads found", "Some people obtained the files", "Identify the people, the data and the harm; likely notifiable if sensitive"],
          ["Logs off, files were findable in search", "Access is unknown and plausible", "Assess conservatively; unknown is not the same as none"],
          ["Logs off, link never shared or indexed, short window", "Access unlikely but unproven", "Explain the reasoning in writing and weigh sensitivity"],
        ],
      },
    },
    {
      h2: "Apply the Privacy Act test when the answer is unknown",
      body: [
        "Section 26WE turns on unauthorised access or disclosure and on whether a reasonable person would conclude serious harm is likely. Section 26WG lists what to weigh: the kind and sensitivity of the information, any security measures, who obtained or could obtain it, and the nature of the harm. Exposure with no security measures to anyone on the internet weighs heavily where the files hold identity documents, bank details or health information.",
        "Because you hold the evidence burden in practice, write down what you looked for and what you found. If the logs were off, say so, and explain the factors that make access more or less likely: how long the files were exposed, whether they were indexed, whether the link was guessable and whether you found copies elsewhere. The assessment has to be reasonable and expeditious, with all reasonable steps to finish within 30 days of becoming aware.",
      ],
    },
    {
      h2: "Make the evidence available next time",
      body: [
        "Turn on object-level logging for any storage that holds personal information, send logs to a separate account with its own retention, and set an alert for permission changes that make storage public. Review sharing settings on a schedule and remove old links. Under APP 11.1 you must take reasonable steps to protect personal information from unauthorised access and disclosure, and APP 11.2 asks you to destroy or de-identify information you no longer need, which also shrinks what can be exposed.",
      ],
    },
  ],
  checklistHeading: "Exposed storage checklist",
  checklist: [
    "Make the storage private and revoke public and broad sharing links.",
    "Screenshot the old configuration and keep the files, do not delete them.",
    "Find the date the exposure began from the audit or change history.",
    "Search for the files and distinctive filenames in search engines and request removal.",
    "Export every available access log for the whole exposure period.",
    "Filter for requests from outside your organisation and unknown addresses.",
    "List the personal information in the files by type and count the people.",
    "Apply the section 26WG factors and record the reasoning, including what is unknown.",
    "Notify the Commissioner and the affected people if the breach is eligible.",
    "Turn on object-level logging and permission-change alerts before closing the incident.",
  ],
  faqs: [
    { q: "Is exposure alone a breach if nobody downloaded the files?", a: "That depends on whether you can show access did not happen and whether a reasonable person would conclude harm is likely. If logs show no outside requests, your position is strong. If you have no logs, the unknown weighs on the assessment." },
    { q: "Will robots.txt hide the files from Google?", a: "No. Google's documentation says not to use robots.txt to block a page you want removed. Use the Removals tool, noindex, a password or deletion of the content, and fix the permission." },
    { q: "Our provider kept no object-level logs. What now?", a: "Look for other records, such as the audit trail of permission changes, web server logs for any front end and search results. State in your assessment what could not be established and why you reached your conclusion anyway." },
    { q: "Do I need a forensic investigator?", a: "Not always. For simple exposures with clear logs you can do the review in house. Engage a specialist when the data is sensitive, the logs are missing or you suspect deliberate download." },
  ],
  sources: [
    { label: "Privacy Act 1988, Part IIIC and Australian Privacy Principle 11", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Google Search Central, remove information from Google", url: "https://developers.google.com/search/docs/crawling-indexing/remove-information" },
    { label: "AWS, logging options for Amazon S3", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/logging-with-S3.html" },
    { label: "AWS CloudTrail, logging data events", url: "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html" },
    { label: "Microsoft Learn, monitor Azure Blob Storage", url: "https://learn.microsoft.com/en-us/azure/storage/blobs/monitor-blob-storage" },
  ],
  related: ["/questions/what-is-a-notifiable-data-breach", "/templates/ndb-notification-checklist", "/templates/incident-response-plan-template", "/data-breach"],
  updated: "2026-12-01",
};

export default entry;
