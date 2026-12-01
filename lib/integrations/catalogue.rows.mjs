// Raw catalogue rows, one entry per line: slug|name|category|method|direction|region|priority|docs_url|what
// Parsed and typed in catalogue.ts. Text names only, no vendor logos, no implied partnership.
export const RAW_ROWS = `
connectwise-manage|ConnectWise PSA (Manage)|PSA|api|both|Global|5|https://developer.connectwise.com/|PLANNED: native connector built, awaiting a first real-tenant test. Open a service ticket when a DMARC, SPF or Essential Eight finding regresses, close it when verified fixed
autotask-psa|Datto Autotask PSA|PSA|api|both|Global|5|https://autotask.net/help/developerhelp/Content/APIs/REST/REST_API_Home.htm|PLANNED: native connector built, awaiting a first real-tenant test. Create tickets and ticket notes for new findings, pull company and contact records to map clients to monitored domains
halopsa|HaloPSA|PSA|api|both|AU/NZ/UK/Global|5|https://halo.haloservicedesk.com/apidoc/info|PLANNED: native connector built, awaiting a first real-tenant test. Raise a ticket per finding with proof attached, sync client list
syncro|Syncro|PSA|api|both|US/AU|4|https://api-docs.syncromsp.com/|VIA_API: create tickets and customer notes when a domain posture drops, pull customers to pre-fill domains
kaseya-bms|Kaseya BMS|PSA|api|push|Global|3||VIA_API: open tickets for failed email authentication and compliance gaps
superops|SuperOps|PSA|api|both|Global/AU|4|https://developer.superops.ai/|VIA_API: create tickets from findings via its GraphQL API, read client and asset lists
atera|Atera|PSA|api|both|Global/AU|4|https://app.atera.com/apidocs|VIA_API: create tickets and alerts when a finding regresses, read customers
freshservice|Freshservice (MSP mode)|PSA|api|push|Global/AU|3|https://api.freshservice.com/|VIA_API: raise an incident per high-severity finding, close on verified fix
connectwise-psa-rmm|ConnectWise Command PSA-RMM bundle|PSA|api|push|Global|1||PLANNED: not scoped separately, covered through ConnectWise PSA entry
zendesk|Zendesk|PSA|api|push|Global|3|https://developer.zendesk.com/api-reference/|VIA_API: open a ticket for a finding, used by smaller MSPs as helpdesk
jira-service-management|Jira Service Management|PSA|api|both|Global|3|https://developer.atlassian.com/cloud/jira/service-desk/rest/|VIA_API: create service requests from findings, sync status back
servicenow|ServiceNow|PSA|api|push|Global|3|https://developer.servicenow.com/dev.do#!/reference/api/latest/rest/|VIA_API: create incidents for findings in larger customers and MSPs
freshdesk|Freshdesk|PSA|api|push|Global|2|https://developers.freshdesk.com/api/|VIA_API: open a ticket when a domain fails authentication
zoho-desk|Zoho Desk|PSA|api|push|Global|2|https://desk.zoho.com/DeskAPIDocument|VIA_API: create tickets from findings
ninjaone|NinjaOne|RMM|api|both|Global/AU|5|https://app.ninjarmm.com/apidocs/|VIA_API: read the org and device list to map clients, write custom fields with posture score, optionally raise ticket via NinjaOne ticketing
n-able-n-central|N-able N-central|RMM|api|both|Global/AU|4|https://developer.n-able.com/|VIA_API: map customers to monitored domains, push a posture status
n-able-n-sight|N-able N-sight|RMM|api|both|Global|3|https://developer.n-able.com/|VIA_API: map clients, push alerts for regressions
datto-rmm|Datto RMM|RMM|api|both|Global/AU|4|https://rmm.datto.com/help/en/Content/2SETUP/APIv2.htm|VIA_API: read sites to map customers, push a posture alert or UDF value
kaseya-vsa|Kaseya VSA|RMM|api|both|Global|3||VIA_API: read organisations, push alerts
kaseya-vsa-x|Kaseya VSA X|RMM|api|both|Global|2||VIA_API: read organisations, push alerts
connectwise-automate|ConnectWise Automate|RMM|api|both|Global|3|https://developer.connectwise.com/|VIA_API: read clients, push a posture alert
action1|Action1|RMM|api|pull|Global|3|https://www.action1.com/api-documentation/|VIA_API: read organisations and endpoints with its API, then add the matching client domains to TITANOS through the REST API. Patch data does not flow into TITANOS reports
pulseway|Pulseway|RMM|api|both|Global|2|https://api.pulseway.com/|VIA_API: map organisations, push notifications on regressions
tanium|Tanium|RMM|api|pull|Global|2|https://developer.tanium.com/|PLANNED: endpoint patch and config data into Essential Eight evidence for enterprise
level-rmm|Level|RMM|api|both|US|2|https://docs.level.io/en/|VIA_API: read groups to map customers, push alerts
splashtop|Splashtop|RMM|webhook|push|Global|2||VIA_WEBHOOK: no direct integration; remote-fix links in findings can open a Splashtop session via URL
screenconnect|ConnectWise ScreenConnect|RMM|webhook|push|Global|2||VIA_WEBHOOK: link a finding to a support session for hands-on fixes
teamviewer|TeamViewer|RMM|webhook|push|Global|1||VIA_WEBHOOK: link a finding to a remote session
it-glue|IT Glue|Documentation|api|both|Global/AU|5|https://api.itglue.com/developer/|VIA_API: write a monthly posture report and domain records to each organisation, flexible asset for DNS and email security
hudu|Hudu|Documentation|api|both|Global|4||VIA_API: write posture reports and DNS assets to company records
confluence|Confluence|Documentation|api|push|Global|2|https://developer.atlassian.com/cloud/confluence/rest/v2/intro/|VIA_API: publish report pages to a client space
sharepoint-docs|SharePoint|Documentation|api|push|Global/AU|4|https://learn.microsoft.com/en-us/graph/api/resources/sharepoint|VIA_API: save PDF reports to a document library through Microsoft Graph
notion|Notion|Documentation|api|push|Global|2|https://developers.notion.com/|VIA_API: append finding summaries to a database
passportal|Passportal|Documentation|api|push|Global|1||PLANNED: not scoped
smileback|SmileBack|Documentation|webhook|push|Global|1||PLANNED: not scoped
pax8|Pax8|Marketplace|api|pull|AU/NZ/US/UK|5|https://devx.pax8.com/|VIA_API: read subscriptions per customer to see which Microsoft 365 tenants exist, then add the matching client domains to TITANOS through the REST API
microsoft-partner-center|Microsoft Partner Center|Marketplace|api|pull|Global/AU|5|https://learn.microsoft.com/en-us/partner-center/developer/|VIA_API: list customer tenants and delegated admin relationships to map clients
ingram-micro-xvantage|Ingram Micro Xvantage|Marketplace|api|pull|AU/NZ/US/UK|3||PLANNED: read cloud subscriptions to map customers, needs partner access
td-synnex-streamone|TD SYNNEX StreamOne|Marketplace|api|pull|US/AU|3||PLANNED: read cloud subscriptions to map customers
dicker-data-cloud|Dicker Data Cloud|Marketplace|api|pull|AU/NZ|3||PLANNED: AU distributor cloud marketplace, no confirmed public API
crayon|Crayon|Marketplace|api|pull|UK/EU/AU|2|https://apidocs.crayon.com/|PLANNED: read subscriptions per customer
sherweb|Sherweb|Marketplace|api|pull|US/CA|2||PLANNED: read subscriptions per customer
arrowsphere|Arrow ArrowSphere|Marketplace|api|pull|UK/EU|2||PLANNED: read subscriptions per customer
aws-marketplace|AWS Marketplace|Marketplace|native|push|Global|2|https://docs.aws.amazon.com/marketplace/latest/userguide/|PLANNED: list TITANOS as a SaaS listing, not an integration
microsoft-appsource|Microsoft AppSource|Marketplace|native|push|Global|2||PLANNED: listing channel, not an integration
cipp|CIPP|MSP Tooling|api|pull|Global/AU|4|https://docs.cipp.app/|VIA_API: read the tenant and domain list from CIPP, which is open source and self-hosted by the MSP, then add the matching client domains to TITANOS through the REST API
rewst|Rewst|MSP Automation|webhook|both|US/AU|3|https://docs.rewst.help/|VIA_WEBHOOK: MSP workflows trigger on TITANOS finding events and call the TITANOS API
zapier|Zapier|Automation|zapier|both|Global|5|https://docs.zapier.com/|PLANNED: generic trigger and action app once the webhook layer is live
make|Make|Automation|make|both|Global|4|https://developers.make.com/api-documentation|PLANNED: generic module through webhooks and HTTP once the API is live
n8n|n8n|Automation|n8n|both|Global|3|https://docs.n8n.io/|PLANNED: webhook and HTTP request nodes against the TITANOS API
power-automate|Power Automate|Automation|webhook|both|Global/AU|4|https://learn.microsoft.com/en-us/power-automate/|VIA_WEBHOOK: HTTP trigger flows for Microsoft 365 shops
liongard|Liongard|MSP Tooling|api|pull|US/AU|3|https://docs.liongard.com/|VIA_API: read the inspected domains with its API, then add them to TITANOS through the REST API
auvik|Auvik|MSP Tooling|api|pull|Global|2||VIA_API: read its client list with its API, then add the matching client domains to TITANOS through the REST API
scalepad|ScalePad Lifecycle Manager|MSP Tooling|api|push|US/AU|3||PLANNED: share posture findings into client business reviews
zomentum|Zomentum|MSP Quoting|api|push|US|2||PLANNED: turn a finding into a quote line for the MSP
quoter|Quoter|MSP Quoting|api|push|US|2|https://docs.quoter.com/|PLANNED: turn a finding into a quote line
connectwise-sell|ConnectWise Sell|MSP Quoting|api|push|Global|2|https://developer.connectwise.com/|PLANNED: quote line from a finding
gradient-msp|Gradient MSP|MSP Billing|api|push|US|1||PLANNED: not scoped
xero-msp|Xero|MSP Billing|api|push|AU/NZ/UK|3|https://developer.xero.com/documentation/|VIA_API: MSP invoicing for per-client TITANOS licences, via Xero API
myob-msp|MYOB|MSP Billing|api|push|AU/NZ|2|https://developer.myob.com/|VIA_API: MSP invoicing for client licences
quickbooks-msp|QuickBooks|MSP Billing|api|push|US/AU|2|https://developer.intuit.com/app/developer/qbo/docs/|VIA_API: MSP invoicing for client licences
msp-microsoft-teams|Microsoft Teams|Notification|webhook|push|Global/AU|5|https://learn.microsoft.com/en-us/microsoftteams/platform/webhooks-and-connectors/what-are-webhooks-and-connectors|VIA_WEBHOOK: post a regression alert into an MSP channel
msp-slack|Slack|Notification|webhook|push|Global|4|https://api.slack.com/messaging/webhooks|VIA_WEBHOOK: post a regression alert into a channel
msp-sentinel|Microsoft Sentinel|SIEM|siem-feed|push|Global|3|https://learn.microsoft.com/en-us/azure/sentinel/|PLANNED: ship findings as events through a feed
msp-cloudflare-dns|Cloudflare DNS|DNS|dns-connector|push|Global|4|https://developers.cloudflare.com/api/|PLANNED: one-tap fix publishes SPF, DKIM or DMARC record through a scoped token supplied by the customer. The Cloudflare connector is built and tested against a mocked API only, not a real zone.
msp-microsoft-365|Microsoft 365 / Entra|Identity|api|pull|Global/AU|5|https://learn.microsoft.com/en-us/graph/overview|PLANNED: read tenant mail flow and security defaults for Essential Eight evidence
msp-google-workspace|Google Workspace|Identity|api|pull|Global|4|https://developers.google.com/workspace/admin/directory|PLANNED: read domains and DKIM state with admin consent
titanos-mcp|TITANOS MCP door|Agent|mcp|both|Global|4||VIA_MCP: an MCP server so an MSP's AI agent can list domains, read findings, start a scan and fetch a report. Applying a fix by agent is planned and not built
generic-webhook|Generic webhook|Generic|webhook|push|Global|5||[PLANNED] A signed webhook service is built (endpoints, retries, a delivery log). Finding events are not yet wired to it, so this is not working for finding alerts.
generic-rest-api|Generic REST API|Generic|api|pull|Global|5||[VIA_API] Read domains, findings and reports with a scoped API key, once the API is launched.
jira|Jira|Ticketing|api|both|Global|5|https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro/|Open a Jira issue when a finding regresses or a new critical finding appears, and close it when the finding is verified fixed.
linear|Linear|Issue tracking|api|push|Global|3|https://developers.linear.app/docs|Create an issue in an engineering team's project when a finding needs a code or DNS change.
github-issues|GitHub Issues|Issue tracking|api|both|Global|4|https://docs.github.com/en/rest/issues|Open an issue in a nominated repository when a finding regresses, and close it on verified fix.
gitlab-issues|GitLab Issues|Issue tracking|api|both|Global|3|https://docs.gitlab.com/ee/api/issues.html|Open an issue in a nominated project for each new finding that needs an infrastructure change.
bitbucket-issues|Bitbucket Issues|Issue tracking|api|push|Global|2|https://developer.atlassian.com/cloud/bitbucket/rest/intro/|Create an issue in a Bitbucket repository when a finding regresses.
azure-devops-boards|Azure DevOps Boards|Issue tracking|api|push|Global|3|https://learn.microsoft.com/en-us/rest/api/azure/devops/|Create a work item for each new critical finding in the client's board.
shortcut|Shortcut|Issue tracking|api|push|Global|1|https://developer.shortcut.com/api/rest/v3|Create a story when a finding needs engineering work.
youtrack|YouTrack|Issue tracking|webhook|push|Global|1||Create an issue when a finding regresses.
redmine|Redmine|Issue tracking|api|push|Global|1|https://www.redmine.org/projects/redmine/wiki/Rest_api|Create an issue for a new finding in self-hosted IT teams' trackers.
asana|Asana|Project management|api|push|Global|3|https://developers.asana.com/docs|Create a task assigned to the right person when a finding needs a fix.
trello|Trello|Project management|api|push|Global|3|https://developer.atlassian.com/cloud/trello/rest/|Add a card to a nominated board when a finding regresses.
monday-com|monday.com|Project management|api|push|Global|3|https://developer.monday.com/api-reference/|Create an item on a security board for each new finding.
clickup|ClickUp|Project management|api|push|Global|2|https://developer.clickup.com/|Create a task for each new finding, with the fix steps in the description.
airtable|Airtable|Project management|api|push|Global|2|https://airtable.com/developers/web/api/introduction|Write findings to a base for MSPs who report from their own tables.
teamwork|Teamwork|Project management|api|push|Global|1|https://apidocs.teamwork.com/|Create a task in a client project when a finding needs action.
wrike|Wrike|Project management|api|push|Global|1|https://developers.wrike.com/|Create a task for each new finding.
basecamp|Basecamp|Project management|api|push|Global|1|https://github.com/basecamp/bc3-api|Post a to-do when a finding needs a fix.
slack|Slack|Team chat|webhook|push|Global|5|https://api.slack.com/messaging/webhooks|Post an alert to a channel when a finding regresses or a new critical finding appears, with a link to the proof.
microsoft-teams|Microsoft Teams|Team chat|webhook|push|Global|5|https://learn.microsoft.com/en-us/microsoftteams/platform/webhooks-and-connectors/how-to/add-incoming-webhook|Post an adaptive card to a Teams channel for each regression, with a one-tap link to the fix.
google-chat|Google Chat|Team chat|webhook|push|Global|4|https://developers.google.com/workspace/chat/quickstart/webhooks|Post a message to a Chat space when a finding regresses.
discord|Discord|Team chat|webhook|push|Global|3|https://discord.com/developers/docs/resources/webhook|Post an alert to a server channel through a webhook for small teams and communities.
telegram|Telegram|Team chat|api|push|Global|3|https://core.telegram.org/bots/api|Send a bot message with the finding summary and a link to the proof.
webex|Webex|Team chat|api|push|Global|2|https://developer.webex.com/docs|Post a message to a Webex space when a finding regresses.
zoom-team-chat|Zoom Team Chat|Team chat|webhook|push|Global|2||Post an alert to a Zoom chat channel when a finding regresses.
mattermost|Mattermost|Team chat|webhook|push|Global|2|https://developers.mattermost.com/integrate/webhooks/incoming/|Post an alert to a channel on a self-hosted Mattermost server through an incoming webhook.
rocket-chat|Rocket.Chat|Team chat|webhook|push|Global|1|https://developer.rocket.chat/|Post an alert to a self-hosted Rocket.Chat channel.
zulip|Zulip|Team chat|api|push|Global|1|https://zulip.com/api/|Post a message to a stream and topic when a finding regresses.
matrix|Matrix|Team chat|webhook|push|Global|1|https://spec.matrix.org/latest/client-server-api/|Post a message to a room for teams on Element or other Matrix servers.
whatsapp-business|WhatsApp Business Cloud API|Messaging|api|push|Global|3|https://developers.facebook.com/docs/whatsapp/cloud-api|Send an approved-template message to an owner when a critical finding appears.
line|LINE|Messaging|api|push|JP/TH/TW|1|https://developers.line.biz/en/docs/messaging-api/|Send a message through the LINE Messaging API to teams that run on LINE.
lark-feishu|Lark / Feishu|Team chat|webhook|push|APAC|1|https://open.larksuite.com/document|Post an alert to a Lark group through a custom bot webhook.
dingtalk|DingTalk|Team chat|webhook|push|CN|1|https://open.dingtalk.com/document/|Post an alert to a DingTalk group through a robot webhook.
wecom|WeCom|Team chat|webhook|push|CN|1|https://developer.work.weixin.qq.com/document/|Post an alert to a WeCom group through a group robot webhook.
twist|Twist|Team chat|api|push|Global|1|https://developer.twist.com/v3/|Post a thread to a channel when a finding regresses.
ntfy|ntfy|Push notifications|webhook|push|Global|1|https://docs.ntfy.sh/publish/|Publish a push notification to a topic with one HTTP request.
pushover|Pushover|Push notifications|api|push|Global|2|https://pushover.net/api|Send a push notification to an owner's phone for critical findings.
gotify|Gotify|Push notifications|api|push|Global|1|https://gotify.net/docs/|Send a push message to a self-hosted Gotify server.
pagerduty|PagerDuty|On-call and alerting|api|both|Global|4|https://developer.pagerduty.com/api-reference/|Trigger an incident through Events API v2 when a critical finding appears, and resolve it when the fix is verified.
opsgenie|Opsgenie|On-call and alerting|api|both|Global|4|https://docs.opsgenie.com/docs/api-overview|Create an alert for the on-call schedule when a critical finding appears and close it on verified fix.
splunk-on-call|Splunk On-Call (VictorOps)|On-call and alerting|webhook|push|Global|2|https://portal.victorops.com/public/api-docs.html|Send an alert to a routing key when a critical finding appears.
grafana-oncall|Grafana OnCall|On-call and alerting|webhook|push|Global|2|https://grafana.com/docs/oncall/latest/|Send an alert through an integration URL so it joins the existing on-call schedule.
incident-io|incident.io|Incident management|api|both|Global|2|https://api-docs.incident.io/|Create an incident for a critical finding and keep its status in step.
firehydrant|FireHydrant|Incident management|api|push|Global|1|https://docs.firehydrant.com/reference|Open an incident when a critical finding appears.
rootly|Rootly|Incident management|api|push|Global|1|https://docs.rootly.com/api-reference/overview|Open an incident when a critical finding appears.
squadcast|Squadcast|On-call and alerting|webhook|push|Global|1||Send an alert to a service through its incoming webhook.
zenduty|Zenduty|On-call and alerting|webhook|push|Global|1|https://docs.zenduty.com/|Send an alert to a service integration when a critical finding appears.
pagertree|PagerTree|On-call and alerting|webhook|push|Global|1|https://pagertree.com/docs/|Send an alert to an integration endpoint.
bigpanda|BigPanda|On-call and alerting|api|push|Global|1|https://docs.bigpanda.io/|Send findings as alerts into an event correlation pipeline.
xmatters|xMatters|On-call and alerting|webhook|push|Global|1||Trigger a notification flow for a critical finding.
datadog-events|Datadog Events|Monitoring|api|push|Global|2|https://docs.datadoghq.com/api/latest/|Send an event or monitor alert so security findings sit beside operational ones.
help-scout|Help Scout|Ticketing|api|push|Global|2|https://developer.helpscout.com/|Create a conversation in a mailbox when a finding regresses.
intercom|Intercom|Ticketing|api|push|Global|1|https://developers.intercom.com/docs|Create a ticket or note in a customer conversation for a finding.
hubspot-tickets|HubSpot Tickets|Ticketing|api|push|Global|3|https://developers.hubspot.com/docs/api/crm/tickets|Create a ticket on the company record when a finding regresses.
salesforce-service-cloud|Salesforce Service Cloud|Ticketing|api|both|Global|3|https://developer.salesforce.com/docs/apis|Create a case on the account when a finding regresses.
gorgias|Gorgias|Ticketing|api|push|Global|1|https://developers.gorgias.com/|Create a ticket for e-commerce teams when a finding affects their store domain.
kayako|Kayako|Ticketing|api|push|Global|1|https://developer.kayako.com/|Create a case when a finding regresses.
happyfox|HappyFox|Ticketing|api|push|Global|1|https://support.happyfox.com/kb/article/360-happyfox-api/|Create a ticket when a finding regresses.
manageengine-servicedesk-plus|ManageEngine ServiceDesk Plus|ITSM|api|both|Global|3|https://www.manageengine.com/products/service-desk/sdpod-v3-api/|Create a request when a finding regresses.
manageengine-servicedesk-plus-msp|ManageEngine ServiceDesk Plus MSP|PSA|api|both|Global|2||Create a request against the right client account for MSPs.
ninjaone-ticketing|NinjaOne Ticketing|PSA|api|push|Global|3|https://app.ninjarmm.com/apidocs/|Create a ticket against the organisation when a finding regresses.
connectwise-psa|ConnectWise PSA (Manage)|PSA|api|both|Global|4|https://developer.connectwise.com/Products/ConnectWise_PSA|Create a service ticket against the company for MSP clients.
topdesk|TOPdesk|ITSM|api|both|EU|2|https://developers.topdesk.com/|Create an incident when a finding regresses.
solarwinds-service-desk|SolarWinds Service Desk|ITSM|api|push|Global|2|https://developer.samanage.com/|Create an incident when a finding regresses.
bmc-helix|BMC Helix ITSM|ITSM|api|push|Global|1||Create an incident record for enterprise teams.
ivanti-itsm|Ivanti Neurons for ITSM|ITSM|webhook|push|Global|1||Create an incident for enterprise teams.
cherwell|Cherwell|ITSM|webhook|push|Global|1||Create an incident for teams still running it.
twilio-sms|Twilio SMS|SMS gateway|api|push|Global|4|https://www.twilio.com/docs/sms|Text an owner when a critical finding appears.
vonage-sms|Vonage SMS|SMS gateway|api|push|Global|2|https://developer.vonage.com/en/messaging/sms/overview|Text an owner when a critical finding appears.
messagebird|MessageBird (Bird)|SMS gateway|api|push|EU/Global|2|https://developers.messagebird.com/|Send an SMS alert for critical findings.
sinch-sms|Sinch SMS|SMS gateway|api|push|Global|2|https://developers.sinch.com/docs/sms/|Send an SMS alert for critical findings.
plivo|Plivo|SMS gateway|api|push|Global|1||Send an SMS alert for critical findings.
amazon-sns|Amazon SNS|SMS gateway|api|push|Global|2||Publish a finding alert to a topic that fans out to SMS, email or HTTPS.
burst-sms|Burst SMS|SMS gateway|api|push|AU|3|https://burstsms.com.au/api|Send an SMS alert through an Australian carrier-connected gateway.
clicksend|ClickSend|SMS gateway|api|push|AU|3|https://developers.clicksend.com/docs/|Send an SMS alert through an Australian gateway.
email|Email (SMTP and transactional)|Email|native|push|Global|5||PLANNED: alert emails to the account owner are built, but the schedule that sends them is not switched on, and reports are not emailed
microsoft-graph-mail|Microsoft 365 / Graph sendMail|Email|api|push|Global|4|https://learn.microsoft.com/en-us/graph/api/user-sendmail|Send alerts from the customer's own Microsoft 365 mailbox so they arrive from a trusted sender.
gmail-api|Gmail API|Email|api|push|Global|4|https://developers.google.com/gmail/api|Send alerts from the customer's own Google Workspace mailbox.
sendgrid|SendGrid|Email|api|push|Global|2|https://www.twilio.com/docs/sendgrid/api-reference|Deliver alert emails through the customer's own SendGrid account.
postmark|Postmark|Email|api|push|Global|2|https://postmarkapp.com/developer|Deliver alert emails through the customer's own Postmark account.
mailgun|Mailgun|Email|api|push|Global|2|https://documentation.mailgun.com/|Deliver alert emails through the customer's own Mailgun account.
amazon-ses|Amazon SES|Email|api|push|Global|2|https://docs.aws.amazon.com/ses/latest/APIReference-V2/Welcome.html|Deliver alert emails through the customer's own SES account.
atlassian-statuspage|Atlassian Statuspage|Status page|api|push|Global|2||Show a component as degraded when a customer-facing mail authentication finding is critical.
better-stack|Better Stack|Status page|api|push|Global|1|https://betterstack.com/docs/uptime/api/getting-started-with-uptime-api/|Create an incident and update the status page when a critical finding appears.
instatus|Instatus|Status page|api|push|Global|1|https://instatus.com/help/api|Update a component's status from a finding.
statuscake|StatusCake|Status page|api|pull|UK/Global|1|https://www.statuscake.com/api/|Pull uptime status in to show beside security posture on a report.
uptimerobot|UptimeRobot|Status page|api|pull|Global|2|https://uptimerobot.com/api/|Pull monitor status in to show beside security posture on a report.
cachet|Cachet|Status page|api|push|Global|1||Update a component on a self-hosted status page.
pipedream|Pipedream|Automation|webhook|both|Global|2|https://pipedream.com/docs/|Trigger code workflows from finding events.
mcp-agent-door|MCP agent door|Generic layer|mcp|both|Global|4|https://modelcontextprotocol.io/|Let an AI agent list domains, read findings and start a scan through a Model Context Protocol server. Applying a fix by agent is planned and not built; fixes stay one tap in the account.
splunk|Splunk|SIEM|siem-feed|push|Global|4|https://docs.splunk.com/Documentation/Splunk/latest/Data/UsetheHTTPEventCollector|Send each finding and regression to Splunk as an event so the SOC sees email security posture beside its other logs.
microsoft-sentinel|Microsoft Sentinel|SIEM|siem-feed|push|Global|5|https://learn.microsoft.com/en-us/azure/sentinel/|Stream findings into a Sentinel workspace and trigger a playbook when a DMARC or SPF finding regresses.
elastic-security|Elastic Security|SIEM|siem-feed|push|Global|3|https://www.elastic.co/guide/en/security/current/index.html|Index findings as ECS documents in Elasticsearch for detection rules and dashboards.
sumo-logic|Sumo Logic|SIEM|webhook|push|Global|2|https://help.sumologic.com/docs/send-data/hosted-collectors/http-source/logs-metrics/|Post findings to a Sumo Logic HTTP source for search and alerting.
datadog|Datadog|SIEM|api|push|Global|3|https://docs.datadoghq.com/api/latest/|Send findings as Datadog events or logs and raise a monitor when posture drops.
google-secops|Google Security Operations (Chronicle)|SIEM|siem-feed|push|Global|3|https://cloud.google.com/chronicle/docs|Ingest findings as unified data model events for correlation with other telemetry.
ibm-qradar|IBM QRadar|SIEM|siem-feed|push|Global|2|https://www.ibm.com/docs/en/qsip|Forward findings to QRadar as syslog or LEEF events.
exabeam|LogRhythm / Exabeam|SIEM|webhook|push|Global|1||Forward findings by webhook or syslog so analysts see email posture changes.
graylog|Graylog|SIEM|webhook|push|Global|2|https://go2docs.graylog.org/current/home.htm|Send findings to a Graylog GELF HTTP input for alerting.
wazuh|Wazuh|SIEM|webhook|push|Global|3|https://documentation.wazuh.com/current/|Forward findings to a Wazuh manager so email posture alerts sit with host alerts.
securonix|Securonix|SIEM|webhook|push|Global|1||Push findings as custom events into Securonix.
huntress|Huntress|XDR/MDR|webhook|push|Global|4|https://api.huntress.io/docs|Share domain risk findings with the ticketing and review process of an MSP that uses Huntress.
crowdstrike-falcon|CrowdStrike Falcon|XDR/EDR|api|push|Global|4|https://falcon.crowdstrike.com/documentation|Send email security findings to Falcon LogScale or Next-Gen SIEM for correlation with endpoint alerts.
sentinelone|SentinelOne|XDR/EDR|api|push|Global|3||Push findings to SentinelOne Singularity Data Lake for hunting alongside endpoint data.
microsoft-defender-office365|Microsoft Defender for Office 365|XDR/Email security|api|pull|Global|5|https://learn.microsoft.com/en-us/defender-office-365/|Read tenant email protection settings to verify anti-phishing posture and report gaps.
microsoft-defender-xdr|Microsoft Defender XDR|XDR|api|push|Global|4|https://learn.microsoft.com/en-us/defender-xdr/|Send findings to the Defender incident queue through the Graph security API.
cortex-xsoar|Palo Alto Cortex XSOAR|SOAR|webhook|push|Global|2|https://xsoar.pan.dev/docs/reference/index|Trigger an XSOAR playbook when a finding opens or regresses.
tines|Tines|SOAR|webhook|push|Global|3|https://www.tines.com/docs/|Start a Tines story from a TITANOS webhook to route findings to the right team.
torq|Torq|SOAR|webhook|push|Global|2|https://docs.torq.io/|Fire a Torq workflow when a finding regresses.
swimlane|Swimlane|SOAR|webhook|push|Global|1||Open a Swimlane case from a webhook when a high severity finding appears.
splunk-soar|Splunk SOAR|SOAR|webhook|push|Global|2||Create a container in Splunk SOAR for each new critical finding.
shuffle-soar|Shuffle|SOAR|webhook|push|Global|2|https://shuffler.io/docs|Run an open source Shuffle workflow from a webhook.
vanta|Vanta|GRC|api|push|Global|4|https://developer.vanta.com/|Supply email authentication test results as evidence for SOC 2 and ISO 27001 controls.
drata|Drata|GRC|api|push|Global|4|https://developers.drata.com/|Push DMARC and Essential Eight evidence into Drata controls.
secureframe|Secureframe|GRC|api|push|Global|3||Provide email security evidence for audit controls.
sprinto|Sprinto|GRC|webhook|push|Global|3||Send posture evidence to Sprinto for continuous compliance checks.
onetrust|OneTrust|GRC/Privacy|api|both|Global|3|https://developer.onetrust.com/|Link Privacy Act posture findings to OneTrust assessments and risk register entries.
servicenow-grc|ServiceNow GRC|GRC|api|push|Global|3|https://developer.servicenow.com/|Create risk and issue records in ServiceNow when a finding regresses.
hyperproof|Hyperproof|GRC|api|push|Global|2|https://developer.hyperproof.app/|Upload posture reports as evidence for mapped controls.
scrut|Scrut|GRC|webhook|push|APAC|2||Send evidence of email security controls to Scrut.
thoropass|Thoropass|GRC|webhook|push|Global|2||Provide control evidence for audits.
au-risk-register-csv|CyberCX / Cyber Risk register (AU)|GRC|native|push|AU|3||Export Essential Eight maturity and Privacy Act gaps as CSV for a client risk register.
essential-eight-assessor-export|CyberCert / Essential Eight assessors|GRC|native|push|AU|3||Hand an assessor a structured Essential Eight evidence export.
rapid7-insightvm|Rapid7 InsightVM|Vulnerability|api|pull|Global|3|https://docs.rapid7.com/insightvm/restful-api/|Pull vulnerability counts to place alongside email security posture in the report.
rapid7-insightidr|Rapid7 InsightIDR|SIEM|webhook|push|Global|2|https://docs.rapid7.com/insightidr/|Send findings to InsightIDR as custom log events.
tenable|Tenable|Vulnerability|api|pull|Global|3|https://developer.tenable.com/|Pull asset and exposure data to enrich a client's domain risk summary.
qualys|Qualys|Vulnerability|api|pull|Global|3|https://www.qualys.com/docs/|Pull scan summaries into the combined client report.
nessus|Nessus|Vulnerability|api|pull|Global|2||Import scan results into the report appendix.
intruder|Intruder|Attack surface|api|pull|Global|2|https://developers.intruder.io/|Pull external exposure findings to complement domain posture.
detectify|Detectify|Attack surface|api|pull|Global|2|https://developer.detectify.com/|Pull web exposure findings for the same domains.
crowdstrike-surface|CrowdStrike Falcon Surface|Attack surface|api|pull|Global|2||Cross-reference external asset discovery with the monitored domain list.
securityscorecard|SecurityScorecard|Security ratings|api|pull|Global|2|https://securityscorecard.readme.io/|Pull a client's rating to show alongside TITANOS findings.
bitsight|BitSight|Security ratings|api|pull|Global|2|https://help.bitsighttech.com/|Pull rating data for the same domains.
shodan|Shodan|Attack surface|api|pull|Global|2|https://developer.shodan.io/api|Look up exposed services on monitored domains for the exposure section.
censys|Censys|Attack surface|api|pull|Global|2|https://search.censys.io/api|Enrich domains with certificate and host data.
virustotal|VirusTotal|Threat intelligence|api|pull|Global|2|https://docs.virustotal.com/reference/overview|Check domain reputation for the sending domain risk summary.
have-i-been-pwned|Have I Been Pwned|Threat intelligence|api|pull|Global|3|https://haveibeenpwned.com/API/v3|Check whether business email addresses appear in known breaches, for the report.
misp|MISP|Threat intelligence|api|push|Global|1|https://www.misp-project.org/openapi/|Share lookalike and spoofing indicators with a MISP community.
dmarc-report-processors|DMARC report processors (dmarcian, Valimail, EasyDMARC, PowerDMARC)|Email authentication|api|pull|Global|4||Read aggregate DMARC data from the customer's existing tool to confirm enforcement progress.
google-postmaster-tools|Google Postmaster Tools|Email authentication|api|pull|Global|3|https://developers.google.com/gmail/postmaster|Read domain reputation and spam rate to explain delivery problems.
cloudflare-dns|Cloudflare DNS|DNS|dns-connector|both|Global|5|https://developers.cloudflare.com/api/|Apply one-tap fixes to SPF, DKIM and DMARC records in the customer's zone. The Cloudflare connector is built and tested against a mocked API only, not a real zone.
godaddy-dns|GoDaddy DNS|DNS|dns-connector|both|Global|4|https://developer.godaddy.com/doc|Publish corrected email records through the registrar's DNS API.
aws-route-53|Amazon Route 53|DNS|dns-connector|both|Global|3|https://docs.aws.amazon.com/Route53/latest/APIReference/|Apply record fixes in a Route 53 hosted zone.
microsoft-entra-id|Microsoft Entra ID|Identity|api|both|Global|5|https://learn.microsoft.com/en-us/entra/identity/|Sign in staff with Entra, and read MFA and conditional access posture for the Essential Eight report.
microsoft-365-exchange|Microsoft 365 / Exchange Online|Email platform|api|pull|Global|5|https://learn.microsoft.com/en-us/graph/overview|Read mail flow, anti-spoofing and DKIM settings so fixes can be checked.
google-workspace|Google Workspace|Identity/Email platform|api|both|Global|5|https://developers.google.com/workspace|Sign in with Google and read domain email authentication and 2-step verification status.
okta|Okta|Identity|api|both|Global|4|https://developer.okta.com/docs/|Offer SSO to MSP staff and read MFA enrolment for the posture report.
jumpcloud|JumpCloud|Identity|api|both|Global|3|https://docs.jumpcloud.com/api/|SSO and device posture inputs for MSP-managed clients.
auth0|Auth0|Identity|api|pull|Global|2|https://auth0.com/docs/api|Accept Auth0 as a login source via OIDC.
ping-identity|Ping Identity|Identity|api|pull|Global|2|https://developer.pingidentity.com/|Accept Ping as a SAML or OIDC identity source.
onelogin|OneLogin|Identity|api|pull|Global|2|https://developers.onelogin.com/|Accept OneLogin as a SAML or OIDC identity source.
duo-security|Duo Security|Identity/MFA|api|pull|Global|3|https://duo.com/docs/adminapi|Read MFA coverage to evidence the Essential Eight MFA control.
saml-sso|Generic SAML 2.0 SSO|Identity|native|pull|Global|4||Let any SAML identity provider sign users in.
oidc-sso|Generic OIDC SSO|Identity|native|pull|Global|4|https://openid.net/specs/openid-connect-core-1_0.html|Let any OpenID Connect provider sign users in.
scim-provisioning|SCIM 2.0 provisioning|Identity|api|pull|Global|3|https://datatracker.ietf.org/doc/html/rfc7644|Create and remove TITANOS users automatically from the customer's identity provider.
1password|1Password|Password manager|api|pull|Global|2|https://developer.1password.com/|Store alert webhook secrets in the customer's vault and check Business adoption.
bitwarden|Bitwarden|Password manager|api|pull|Global|2|https://bitwarden.com/help/api/|Read organisation policy status for the password section of the report.
keeper-security|Keeper|Password manager|api|pull|Global|1||Read adoption data for the report.
proofpoint|Proofpoint|Email security|api|pull|Global|3|https://help.proofpoint.com/|Read gateway configuration to confirm it matches the published records.
mimecast|Mimecast|Email security|api|pull|Global|4|https://integrations.mimecast.com/documentation/|Check inbound routing and DMARC handling against domain records.
abnormal-security|Abnormal Security|Email security|api|pull|Global|2||Compare detected impersonation attempts with domain posture.
knowbe4|KnowBe4|Security awareness|api|both|Global|3|https://developer.knowbe4.com/|Suggest training for staff when a phishing or spoofing finding appears.
slack-alerts|Slack alerts|Alerting|webhook|push|Global|5|https://api.slack.com/messaging/webhooks|Post finding alerts to a Slack channel.
servicenow-itsm|ServiceNow ITSM|Ticketing|api|push|Global|3|https://developer.servicenow.com/|Create an incident for each critical finding.
mcp-agents|Model Context Protocol agents|Agent door|mcp|both|Global|4|https://modelcontextprotocol.io/|Let an AI agent list domains, read findings and start a scan through an MCP server. Applying a fix by agent is planned and not built.
titanos-rest-api|Generic REST API|Generic|api|both|Global|5||Let any tool read domains, findings and reports with an API key.
syslog-cef|Syslog / CEF export|Generic|siem-feed|push|Global|3||Emit findings in CEF for any SIEM that accepts syslog.
cloudflare-dmarc-management|Cloudflare DMARC Management|DMARC reports|api|pull|Global|3|https://developers.cloudflare.com/dmarc-management/|Pull aggregate report summaries for domains already monitored in Cloudflare so findings carry sender-level pass and fail proof.
azure-dns|Azure DNS|DNS|dns-connector|both|Global|3|https://learn.microsoft.com/en-us/azure/dns/|Read zone records and write approved email authentication fixes using a scoped service principal.
google-cloud-dns|Google Cloud DNS|DNS|dns-connector|both|Global|3|https://cloud.google.com/dns/docs|Read managed zones and apply approved SPF/DKIM/DMARC record changes.
namecheap-dns|Namecheap DNS|DNS|dns-connector|both|Global|3|https://www.namecheap.com/support/api/intro/|Read host records and write approved email authentication fixes (API key plus IP allowlist required by Namecheap).
crazy-domains|Crazy Domains|DNS|native|push|AU|4||Walk the owner through the exact record to paste; no public DNS API confirmed, so guided fix only.
ventraip|VentraIP|DNS|native|push|AU|4||Guided fix with the exact record text for VentraIP-hosted DNS; no public DNS API confirmed.
netregistry|Netregistry|DNS|native|push|AU|3||Guided fix with copy-ready records for Netregistry DNS; no public DNS API confirmed.
squarespace-domains|Squarespace Domains|DNS|native|push|Global|3||Guided fix with copy-ready records for domains moved from Google Domains; no public DNS API confirmed.
dnsimple|DNSimple|DNS|dns-connector|both|Global|2|https://developer.dnsimple.com/|Read zone records and apply approved email authentication fixes through the DNSimple API.
ns1-connect|NS1 Connect|DNS|dns-connector|both|Global|2||Audit zone records for email authentication and apply approved changes through the NS1 API.
akamai-edge-dns|Akamai Edge DNS|DNS|dns-connector|both|Global|2|https://techdocs.akamai.com/edge-dns/reference/api-summary|Read zone records for mid-market and enterprise customers and propose approved TXT fixes.
digitalocean-dns|DigitalOcean DNS|DNS|dns-connector|both|Global|2|https://docs.digitalocean.com/reference/api/|Read domain records and apply approved email authentication fixes.
vercel-dns|Vercel DNS|DNS|dns-connector|both|Global|2|https://vercel.com/docs/rest-api|Read and write DNS records for domains managed in Vercel after owner approval.
hetzner-dns|Hetzner DNS|DNS|dns-connector|both|EU|1|https://dns.hetzner.com/api-docs|Read zone records and apply approved TXT fixes.
ovhcloud-dns|OVHcloud DNS|DNS|dns-connector|both|EU|2|https://api.ovh.com/|Read zone records and apply approved email authentication fixes.
gandi-livedns|Gandi LiveDNS|DNS|dns-connector|both|EU|2|https://api.gandi.net/docs/|Read and write zone records for approved SPF/DKIM/DMARC fixes.
porkbun-dns|Porkbun DNS|DNS|dns-connector|both|Global|1|https://porkbun.com/api/json/v3/documentation|Read and write DNS records through the Porkbun API for approved fixes.
name-com-dns|Name.com DNS|DNS|dns-connector|both|Global|1|https://www.name.com/api-docs|Read and write DNS records for approved email authentication fixes.
dynadot-dns|Dynadot DNS|DNS|dns-connector|both|Global|1|https://www.dynadot.com/domain/api-document|Read and set DNS records via the Dynadot API for approved fixes.
hostinger-dns|Hostinger DNS|DNS|dns-connector|both|Global|2|https://developers.hostinger.com/|Read and update DNS records through the Hostinger API after owner approval.
ionos-dns|IONOS DNS|DNS|dns-connector|both|EU|2|https://developer.hosting.ionos.com/docs/dns|Read and write zone records for approved email authentication fixes.
ultradns|UltraDNS|DNS|dns-connector|both|Global|1|https://docs.ultradns.com/|Audit enterprise zone records and apply approved changes.
dns-made-easy|DNS Made Easy|DNS|dns-connector|both|Global|1|https://api-docs.dnsmadeeasy.com/|Read and write DNS records through the REST API for approved fixes.
bunny-dns|Bunny DNS|DNS|dns-connector|both|EU|1|https://docs.bunny.net/|Read and write zone records for approved SPF/DKIM/DMARC fixes.
linode-dns|Linode (Akamai Cloud) DNS|DNS|dns-connector|both|Global|1|https://techdocs.akamai.com/linode-api/reference|Read and write domain records for approved email authentication fixes.
cpanel-whm-dns|cPanel / WHM DNS|DNS|dns-connector|both|Global|4|https://api.docs.cpanel.net/|Read zone files on cPanel hosting (common with AU web hosts) and add approved TXT records through the UAPI.
plesk-dns|Plesk DNS|DNS|dns-connector|both|Global|2|https://docs.plesk.com/en-US/obsidian/api-rpc/|Read and write DNS zones on Plesk-managed hosting for approved fixes.
generic-dns-lookup|Generic DNS (read-only lookup)|DNS|native|pull|Global|5||Passive public DNS lookup of SPF/DKIM/DMARC/MX for any domain at any provider, with no credentials; fixes shown as copy-ready records.
microsoft-365-exchange-online|Microsoft 365 / Exchange Online|Email platform|api|both|Global|5|https://learn.microsoft.com/en-us/graph/overview|Read tenant domains, DKIM signing status and mail flow settings, and enable DKIM on approval, through Microsoft Graph and Exchange Online.
microsoft-defender-office-365|Microsoft Defender for Office 365|Email platform|api|pull|Global|3|https://learn.microsoft.com/en-us/defender-office-365/|Pull spoofing and impersonation detections to attach as proof beside DMARC findings.
zoho-mail|Zoho Mail|Email platform|api|both|Global|3|https://www.zoho.com/mail/help/api/|Read domain verification and DKIM settings and guide the owner to publish the matching records.
fastmail|Fastmail|Email platform|native|pull|Global|1|https://www.fastmail.com/dev/|Guided DNS fixes for Fastmail custom domains; JMAP is available for mailbox access if the owner wants report ingestion.
proofpoint-essentials|Proofpoint Essentials|Email platform|native|pull|Global|2||Guided SPF include and gateway routing checks for Proofpoint-fronted domains.
barracuda-email-security|Barracuda Email Security|Email platform|native|pull|Global|2||Guided SPF include and gateway routing checks for Barracuda-fronted domains.
mailchimp|Mailchimp|Email sender|api|pull|Global|5|https://mailchimp.com/developer/|Read sending domain authentication status and tell the owner which Mailchimp records are missing.
mandrill|Mandrill (Mailchimp Transactional)|Email sender|api|pull|Global|2|https://mailchimp.com/developer/transactional/|Read sending and tracking domain checks for transactional mail.
hubspot|HubSpot|Email sender|api|both|Global|4|https://developers.hubspot.com/docs|Read connected sending domains and DKIM/SPF status, and push a task to the owning contact when a finding regresses.
salesforce-marketing-cloud|Salesforce Marketing Cloud|Email sender|api|pull|Global|3|https://developer.salesforce.com/docs/marketing/marketing-cloud/overview|Read sender authentication package status for enterprise senders.
salesforce-pardot|Salesforce Account Engagement (Pardot)|Email sender|api|pull|Global|2|https://developer.salesforce.com/docs/marketing/pardot/overview|Check sending domain alignment for B2B marketing mail.
klaviyo|Klaviyo|Email sender|api|pull|Global|3|https://developers.klaviyo.com/|Read dedicated sending domain status for ecommerce senders and flag missing authentication.
campaign-monitor|Campaign Monitor|Email sender|api|pull|Global|3|https://www.campaignmonitor.com/api/|Read sending domain authentication status and report missing records.
brevo|Brevo (Sendinblue)|Email sender|api|pull|Global|3|https://developers.brevo.com/|Read authenticated sender domains and report missing DKIM or DMARC.
mailjet|Mailjet|Email sender|api|pull|Global|2|https://dev.mailjet.com/|Read sender domain validation status and report gaps.
constant-contact|Constant Contact|Email sender|api|pull|Global|3|https://developer.constantcontact.com/|Guided DKIM and SPF checks for small business newsletter senders.
activecampaign|ActiveCampaign|Email sender|api|pull|Global|3|https://developers.activecampaign.com/|Read sending domain authentication and report missing records.
resend|Resend|Email sender|api|pull|Global|2|https://resend.com/docs|Read domain verification records and status for developer-led senders.
customer-io|Customer.io|Email sender|api|pull|Global|2|https://customer.io/docs/api/|Read sending domain status and report missing authentication.
braze|Braze|Email sender|api|pull|Global|1|https://www.braze.com/docs/api/home|Guided checks for enterprise sending domains.
iterable|Iterable|Email sender|api|pull|Global|1|https://api.iterable.com/api/docs|Guided checks for sending domain authentication.
marketo|Adobe Marketo Engage|Email sender|api|pull|Global|2|https://developers.marketo.com/|Guided SPF/DKIM checks for Marketo sending domains.
mailerlite|MailerLite|Email sender|api|pull|Global|2|https://developers.mailerlite.com/|Read domain authentication status and report missing records.
kit-convertkit|Kit (ConvertKit)|Email sender|api|pull|Global|1|https://developers.kit.com/|Guided DKIM and SPF checks for creator and small business senders.
drip|Drip|Email sender|api|pull|Global|1|https://developer.drip.com/|Guided authentication checks for ecommerce senders.
smtp2go|SMTP2GO|Email sender|api|pull|AU|2|https://developers.smtp2go.com/|Read verified sender domains and report missing records.
elastic-email|Elastic Email|Email sender|api|pull|Global|1|https://elasticemail.com/developers|Read domain verification state and report gaps.
mailtrap|Mailtrap|Email sender|api|pull|Global|1|https://api-docs.mailtrap.io/|Read sending domain verification status and report gaps.
zoho-campaigns|Zoho Campaigns|Email sender|api|pull|Global|2|https://www.zoho.com/campaigns/help/api/|Guided authentication checks for Zoho sending domains.
shopify-email|Shopify Email|Email sender|native|pull|Global|3|https://shopify.dev/docs/api|Guided SPF/DKIM/DMARC checks for Shopify store sender domains.
dmarc-rua-mailbox|DMARC aggregate report mailbox (rua)|DMARC reports|native|pull|Global|5|https://datatracker.ietf.org/doc/html/rfc7489|Ingest RFC 7489 aggregate XML reports sent to a TITANOS rua address so every sending source gets a pass or fail record as proof.
parsedmarc|parsedmarc|DMARC reports|webhook|pull|Global|2|https://domainaware.github.io/parsedmarc/|Accept parsed aggregate and forensic report output from the open source parser for customers who already run it.
dmarcian|dmarcian|DMARC reports|api|pull|Global|3||Import report data and policy state from an existing dmarcian account so customers do not repoint rua.
easydmarc|EasyDMARC|DMARC reports|api|pull|Global|3||Import report data from an existing EasyDMARC account, commonly resold by MSPs.
valimail|Valimail|DMARC reports|api|pull|Global|2||Import enforcement status from an existing Valimail account.
powerdmarc|PowerDMARC|DMARC reports|api|pull|Global|3||Import report data from an existing PowerDMARC account, common with MSPs.
red-sift-ondmarc|Red Sift OnDMARC|DMARC reports|api|pull|Global|2||Import report data from an existing OnDMARC account.
sendmarc|Sendmarc|DMARC reports|api|pull|AU|3||Import report data from a Sendmarc account, popular with MSPs in Australia and South Africa.
postmark-dmarc-digests|Postmark DMARC Digests|DMARC reports|webhook|pull|Global|2||Accept weekly digest data from customers using the free Postmark service as an alternative report source.
uriports|URIports|DMARC reports|api|pull|EU|1||Import aggregate report data from an existing URIports account.
mimecast-dmarc-analyzer|Mimecast DMARC Analyzer|DMARC reports|api|pull|Global|2|https://developer.services.mimecast.com/|Import report data from an existing Mimecast DMARC Analyzer account.
mxtoolbox|MXToolbox|DMARC reports|api|pull|Global|2|https://mxtoolbox.com/restapi.aspx|Cross-check TITANOS DNS findings against MXToolbox lookups when a customer or MSP asks for a second opinion.
generic-dns-dmarc-webhook|Generic DNS or DMARC webhook|DMARC reports|webhook|pull|Global|4||Any tool not listed can post a JSON event (new sender seen, policy changed) to a TITANOS webhook and have it attached to the right finding.
workato|Workato|automation-platform|api|both|Global|2|https://docs.workato.com/|[VIA_API via HTTP connector and webhook trigger, once live] Enterprise recipe sends compliance findings to ITSM and GRC systems.
ifttt|IFTTT|automation-platform|webhook|push|Global|2|https://ifttt.com/docs|[VIA_WEBHOOK through Webhooks service, once live] Send a phone notification or smart-light alert on a critical finding.
tray-io|Tray.io|automation-platform|api|both|Global|2|https://docs.tray.ai/|[VIA_API through HTTP connector, once live] Enterprise workflow syncs findings and reports to CRM and ticketing.
boomi|Boomi|automation-platform|api|pull|Global|2|https://help.boomi.com/|[VIA_API through REST connector, once live] Pull posture scores into an enterprise integration flow.
mulesoft|MuleSoft Anypoint|automation-platform|api|both|Global|2|https://docs.mulesoft.com/|[VIA_API from OpenAPI spec via Anypoint, once live] Expose TITANOS findings through an enterprise API gateway.
activepieces|Activepieces|automation-platform|webhook|both|Global|2||[VIA_WEBHOOK once live] Open-source automation reacts to finding events.
windmill|Windmill|automation-platform|api|both|Global|1|https://docs.windmill.dev/|[VIA_API once live] Script and flow runner calls the scan API and handles findings webhooks.
automatisch|Automatisch|automation-platform|webhook|push|Global|1||[VIA_WEBHOOK once live] Self-hosted Zapier alternative receives finding events.
huginn|Huginn|automation-platform|webhook|push|Global|1||[VIA_WEBHOOK once live] Self-hosted agents consume finding events.
retool|Retool|internal-tools|api|pull|Global|3|https://docs.retool.com/|[VIA_API once live] MSP builds an internal dashboard over the TITANOS API for all client tenants.
google-apps-script|Google Apps Script|developer-surface|api|pull|Global|3|https://developers.google.com/apps-script|[VIA_API via UrlFetchApp, once live] Sheet-bound script pulls scores and findings on a schedule.
apple-shortcuts|Apple Shortcuts|automation-platform|api|both|Global|2|https://support.apple.com/guide/shortcuts/welcome/ios|[VIA_API via Get Contents of URL, once live] Owner taps a shortcut to see today's posture score or start a rescan.
temporal|Temporal|workflow-engine|api|both|Global|1|https://docs.temporal.io/|[VIA_API once live] Durable workflow starts a scan and waits for the completion webhook.
rundeck|Rundeck|workflow-engine|api|both|Global|1|https://docs.rundeck.com/|[VIA_API once live] Runbook job runs a rescan after an operator applies a fix.
claude-mcp|Claude (MCP client)|mcp-client|mcp|both|Global|5|https://docs.claude.com/en/docs/mcp|[VIA_MCP] Ask Claude Code, or Claude Desktop through mcp-remote, what the DMARC status is and have it call the scan and findings tools once the server is launched. The Claude app connector screen is planned and needs OAuth, which is not built. Bring your own client: TITANOS has not tested this client.
chatgpt-mcp|ChatGPT (MCP and connectors)|mcp-client|mcp|both|Global|5|https://platform.openai.com/docs/mcp|[PLANNED] The ChatGPT app connector needs OAuth, which is not built. A developer can call the MCP server from the OpenAI API with a headers field once it is launched, but that route is unverified.
cursor-mcp|Cursor|mcp-client|mcp|pull|Global|3|https://cursor.com/docs/context/mcp|[VIA_MCP] Developer asks Cursor to check the domain's email security before shipping, once the server is launched. Bring your own client: TITANOS has not tested this client.
vscode-mcp|VS Code (Copilot MCP)|mcp-client|mcp|pull|Global|3|https://code.visualstudio.com/docs/copilot/customization/mcp-servers|[VIA_MCP] Query domains and findings from the editor chat, once the server is launched. Bring your own client: TITANOS has not tested this client.
mcp-spec|Model Context Protocol (spec)|mcp-client|mcp|both|Global|5|https://modelcontextprotocol.io/docs/getting-started/intro|[VIA_MCP] TITANOS has an MCP server, so any MCP client can read posture and start scans once it is launched. Bring your own client: TITANOS has not tested this client.
openapi|OpenAPI Specification|api-standard|api|both|Global|5|https://spec.openapis.org/oas/latest.html|[VIA_API] An OpenAPI 3 description of the TITANOS API is written, so any tool can generate clients and connectors. It becomes available when the API is launched.
openapi-generator|OpenAPI Generator|sdk-generator|api|both|Global|3|https://openapi-generator.tech/docs/generators|[VIA_API once spec is published] Generate a client in 50+ languages from the TITANOS spec.
speakeasy|Speakeasy|sdk-generator|api|both|Global|2|https://docs.speakeasy.com/|[PLANNED] Candidate tool for generating official TypeScript and Python SDKs from the spec.
stainless|Stainless|sdk-generator|api|both|Global|2|https://www.stainless.com/docs|[PLANNED] Candidate tool for generating official SDKs from the spec.
fern|Fern|sdk-generator|api|both|Global|2||[PLANNED] Candidate tool for SDKs and a hosted API reference.
standard-webhooks|Standard Webhooks|webhook-standard|webhook|push|Global|4|https://github.com/standard-webhooks/standard-webhooks|[PLANNED] Signing to the Standard Webhooks spec is built and tested against its published vector. Finding events are not yet raised, so nothing is delivered to customers.
cloudevents|CloudEvents|webhook-standard|webhook|push|Global|3|https://cloudevents.io/|[PLANNED] Offer finding events in CloudEvents envelope format for event buses.
generic-webhooks|Generic webhooks (outbound)|webhook-standard|webhook|push|Global|5||[PLANNED] A signed webhook service is built (endpoints, retries, a delivery log). Finding events are not yet wired to it, so this is not working for finding alerts.
inbound-webhooks|Generic webhooks (inbound)|webhook-standard|webhook|pull|Global|3||[PLANNED] Accept a signed POST from any system to start a rescan after a change.
postman|Postman|developer-surface|api|pull|Global|3||[VIA_API once spec is published] Import the OpenAPI spec as a collection to explore and test.
terraform|Terraform provider|infrastructure-as-code|api|both|Global|3|https://developer.hashicorp.com/terraform/plugin/framework|[PLANNED] Manage monitored domains and alert rules as code, and gate plans on posture.
pulumi|Pulumi|infrastructure-as-code|api|push|Global|1|https://pulumi.com/docs|[VIA_API; bridged from the Terraform provider once it exists] Declare monitored domains in code.
ansible|Ansible|infrastructure-as-code|api|both|Global|2|https://docs.ansible.com/|[VIA_API through uri module, once live] Playbook triggers a rescan after DNS changes are applied.
github-actions|GitHub Actions|ci-cd|api|both|Global|4|https://docs.github.com/en/actions|[PLANNED action; VIA_API with curl today once live] Fail a pipeline if a domain's SPF or DMARC regresses.
gitlab-ci|GitLab CI|ci-cd|api|both|Global|2|https://docs.gitlab.com/ee/ci/|[VIA_API once live] Pipeline job checks posture before release.
circleci|CircleCI|ci-cd|api|pull|Global|1|https://circleci.com/docs/|[VIA_API once live] Pipeline step gates on posture score.
jenkins|Jenkins|ci-cd|api|pull|Global|1|https://www.jenkins.io/doc/|[VIA_API once live] Build step checks posture via the REST API.
azure-devops|Azure DevOps|ci-cd|webhook|both|Global|3|https://learn.microsoft.com/en-us/azure/devops/service-hooks/overview|[VIA_WEBHOOK through service hooks, once live] Create a work item when a finding regresses.
titanos-cli|TITANOS CLI|cli|api|both|Global|4||[VIA_API] Run scans and print findings from a terminal or cron job, with JSON output. The command line tool is written and tested against a mock; it is not yet published to a package registry.
titanos-typescript-sdk|TITANOS TypeScript SDK|developer-surface|api|both|Global|4||[VIA_API] A typed TypeScript client for the TITANOS API, written and tested against a mock. It is not yet published to a package registry.
titanos-python-sdk|TITANOS Python SDK|developer-surface|api|both|Global|4||[VIA_API] A Python client for the TITANOS API, written and tested against a mock. It is not yet published to a package registry.
google-sheets|Google Sheets|data-sink|zapier|push|Global|5|https://developers.google.com/sheets/api|[VIA_ZAPIER, VIA_MAKE or Apps Script once live] Append each finding as a row for a simple tracker.
coda|Coda|data-sink|api|push|Global|2|https://coda.io/developers/apis/v1|[VIA_API once live] Insert findings as rows in a Coda table.
smartsheet|Smartsheet|data-sink|zapier|push|Global|2||[VIA_ZAPIER or VIA_MAKE once live] Add findings to a tracking sheet.
excel-graph|Microsoft Excel (Graph)|data-sink|webhook|push|Global|4|https://learn.microsoft.com/en-us/graph/api/overview|[VIA_POWER_AUTOMATE once live] Append findings to a workbook on OneDrive or SharePoint.
microsoft-graph|Microsoft Graph|identity-and-m365|native|pull|Global|5|https://learn.microsoft.com/en-us/graph/api/overview|[PLANNED] Read tenant email security settings and secure score, with consent, to enrich findings.
google-calendar|Google Calendar|calendar|zapier|push|Global|2|https://developers.google.com/calendar/api|[VIA_ZAPIER or VIA_MAKE once live] Put a monthly report review on the calendar.
connectwise|ConnectWise|psa-rmm|api|push|Global|4||[VIA_API once live] MSP opens a PSA ticket from a finding.
autotask|Autotask PSA|psa-rmm|api|push|Global|4||[VIA_API once live] MSP creates a ticket from a finding.
datto|Datto RMM and Autotask|psa-rmm|api|both|Global|3||[VIA_API once live] Sync client posture into the MSP stack.
xero|Xero|accounting|api|both|AU, NZ, UK|3|https://developer.xero.com/documentation/|[VIA_API once live] Record report invoices for MSP resale, read only on the TITANOS side.
elastic|Elastic|siem|siem-feed|push|Global|3|https://www.elastic.co/guide/en/elasticsearch/reference/current/rest-apis.html|[PLANNED siem-feed] Index findings for Kibana dashboards and detections.
grafana|Grafana|observability|api|pull|Global|2|https://grafana.com/docs/grafana/latest/alerting/|[VIA_API once live] Chart posture score over time and alert on drops.
prometheus|Prometheus|observability|api|pull|Global|2|https://prometheus.io/docs/alerting/latest/configuration/|[PLANNED] Expose a metrics endpoint for scores and open finding counts.
sentry|Sentry|observability|webhook|pull|Global|1|https://docs.sentry.io/api/|[VIA_WEBHOOK once live] Receive release events to trigger a rescan.
aws-eventbridge|AWS EventBridge|event-bus|webhook|push|Global|2|https://docs.aws.amazon.com/eventbridge/|[VIA_WEBHOOK through API destinations, once live] Route finding events into AWS workflows.
azure-event-grid|Azure Event Grid|event-bus|webhook|push|Global|2|https://learn.microsoft.com/en-us/azure/event-grid/|[VIA_WEBHOOK once live] Route finding events into Azure functions.
gcp-pubsub|Google Cloud Pub/Sub|event-bus|webhook|push|Global|1|https://cloud.google.com/pubsub/docs|[VIA_WEBHOOK once live] Fan out finding events to GCP services.
cloudflare|Cloudflare|dns-connector|dns-connector|both|Global|4|https://developers.cloudflare.com/workers/|[PLANNED dns-connector] Read DNS records, and apply a one-tap SPF or DMARC fix with a scoped token the customer grants. The Cloudflare connector is built and tested against a mocked API only, not a real zone.
looker-studio|Looker Studio|reporting|api|pull|Global|2|https://developers.google.com/looker-studio|[VIA_API through Sheets sink, once live] Dashboard on posture history for clients.
power-bi|Power BI|reporting|api|pull|Global|3|https://learn.microsoft.com/en-us/power-bi/developer/|[VIA_API once live] Report posture trends across client tenants.
metabase|Metabase|reporting|api|pull|Global|1|https://www.metabase.com/docs/latest/api|[VIA_API once live] Query exported findings for dashboards.
supabase|Supabase|data-sink|webhook|push|Global|1|https://supabase.com/docs|[VIA_WEBHOOK once live] Store finding events in a Postgres table.
myob|MYOB|accounting|api|pull|AU/NZ|5|https://developer.myob.com/|Pull the company file contact list to match client domains, and log a note when a finding is resolved.
quickbooks-online|QuickBooks Online|accounting|api|both|US/Global|4|https://developer.intuit.com/app/developer/qbo/docs/get-started|Pull customer records to map business domains to TITANOS sites and push the monthly subscription invoice reference.
sage|Sage Business Cloud|accounting|api|pull|UK/Global|3|https://developer.sage.com/|Pull customer contacts to match domains to client records.
reckon-one|Reckon One|accounting|api|pull|AU/NZ|2|https://developer.reckon.com/|Pull customer contacts to match domains to client records.
zoho-books|Zoho Books|accounting|zapier|pull|Global|2|https://www.zoho.com/books/api/v3/|Pull customer contacts to match domains to client records.
freshbooks|FreshBooks|accounting|zapier|both|US/Global|2|https://www.freshbooks.com/api/start|Pull client records to match domains, and send a report link to the client.
netsuite|NetSuite|accounting|api|pull|Global|1|https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/chapter_1540391670.html|Pull customer records for mid-size clients to map domains to accounts.
salesforce|Salesforce|crm|api|both|Global|4|https://developer.salesforce.com/docs|Create a case against the account when a high severity finding opens.
pipedrive|Pipedrive|crm|api|both|Global|4|https://developers.pipedrive.com/docs/api/v1|Add an activity to the organisation when a scan finishes, and pull organisation domains.
zoho-crm|Zoho CRM|crm|api|both|Global|3|https://www.zoho.com/crm/developer/docs/api/v6/|Create a task on the account when a finding regresses, and pull account domains.
dynamics-365|Microsoft Dynamics 365|crm|api|both|Global|2|https://learn.microsoft.com/en-us/dynamics365/|Create a case against the account when a finding opens.
fergus|Fergus|trades-field-service|webhook|push|AU/NZ|4||Add a job note against the customer when a finding needs a site visit or a device change.
jobber|Jobber|trades-field-service|api|both|AU/US/CA|4|https://developer.getjobber.com/docs/|Create a request or follow-up task on the client when a finding opens.
servicem8|ServiceM8|trades-field-service|api|both|AU/NZ|5|https://developer.servicem8.com/|Create a job note or queued job against the client when a finding opens.
simpro|simPRO|trades-field-service|api|both|AU/NZ/UK|4|https://developer.simprogroup.com/apidoc/|Add a customer note or follow-up task when a finding opens.
tradify|Tradify|trades-field-service|zapier|push|AU/NZ/UK|3||Add a note against the customer when a finding opens.
aroflo|AroFlo|trades-field-service|api|both|AU/NZ|3|https://apidocs.aroflo.com/|Create a task against the client when a finding opens.
ascora|Ascora|trades-field-service|webhook|push|AU|2||Create a job note against the customer when a finding opens.
housecall-pro|Housecall Pro|trades-field-service|zapier|push|US|2|https://docs.housecallpro.com/|Add a job note when a finding opens.
servicetitan|ServiceTitan|trades-field-service|api|push|US|1|https://developer.servicetitan.io/|Create a follow-up task on the customer when a finding opens.
employment-hero|Employment Hero|hr-payroll|api|pull|AU/NZ/UK|3|https://developer.employmenthero.com/|Pull the staff list to suggest who needs security awareness follow-up.
deputy|Deputy|hr-payroll|api|pull|AU/Global|2|https://developer.deputy.com/|Pull the staff list to match mailboxes to the people who work there.
clio|Clio|practice-law|api|both|Global|3|https://docs.developers.clio.com/|Add a matter note and send a Privacy Act posture report to the firm.
actionstep|Actionstep|practice-law|api|both|AU/NZ/US|3|https://docs.actionstep.com/|Add a matter note when a finding affects the firm and pull firm contacts.
leap-legal|LEAP|practice-law|webhook|push|AU/UK/NZ|3||Attach a report to the firm record through the generic layer.
smokeball|Smokeball|practice-law|webhook|push|AU/US|2||Attach a report to the firm record through the generic layer.
lawmaster|LawMaster|practice-law|webhook|push|AU|1||Attach a report to the firm record through the generic layer.
karbon|Karbon|practice-accounting|api|both|AU/US/Global|3|https://developers.karbonhq.com/|Create a work item for the accounting firm when a client finding opens.
xero-practice-manager|Xero Practice Manager|practice-accounting|api|push|AU/NZ/UK|3|https://developer.xero.com/documentation/|Add a job note against the client when a finding opens.
practice-ignition|Practice Ignition|practice-accounting|zapier|pull|AU/Global|2||Pull the client list to map accounting firm clients to domains.
fyi-docs|FYI Docs|practice-accounting|webhook|push|AU/NZ|2||File a monthly report into the client folder.
best-practice-software|Best Practice|practice-medical|webhook|push|AU/NZ|3||Pull clinic details to map the practice to its domain and send a posture report to the practice manager.
medical-director|Medical Director|practice-medical|webhook|push|AU|3||Send a posture report to the practice manager through the generic layer. No patient data is read.
zedmed|Zedmed|practice-medical|webhook|push|AU|2||Send a posture report to the practice manager through the generic layer. No patient data is read.
cliniko|Cliniko|practice-medical|api|both|AU/Global|3|https://docs.api.cliniko.com/|Pull the business details to map the clinic to its domain and send a posture report to the owner.
halaxy|Halaxy|practice-medical|webhook|push|AU|2||Send a posture report to the clinic owner through the generic layer.
nookal|Nookal|practice-medical|zapier|push|AU/NZ|2||Send a posture report to the clinic owner through the generic layer.
exact-dental|Exact (Software of Excellence)|practice-dental|webhook|push|AU/NZ|2||Send a posture report to the dental practice manager through the generic layer.
oasis-dental|Oasis Dental|practice-dental|webhook|push|AU|1||Send a posture report to the dental practice manager through the generic layer.
shopify|Shopify|ecommerce|api|pull|Global|5|https://shopify.dev/docs/api|Pull the store domain, check the sending domain for DMARC alignment and report when store email fails authentication.
woocommerce|WooCommerce|ecommerce|api|pull|Global|4|https://woocommerce.github.io/woocommerce-rest-api-docs/|Pull the store domain and check order email authentication.
bigcommerce|BigCommerce|ecommerce|api|pull|Global|3|https://developer.bigcommerce.com/docs|Pull the store domain and check store email authentication.
neto-maropost|Maropost Commerce (Neto)|ecommerce|api|pull|AU|3|https://developers.maropost.com/|Pull the store domain and check store email authentication.
adobe-commerce|Adobe Commerce (Magento)|ecommerce|api|pull|Global|2|https://developer.adobe.com/commerce/webapi/|Pull the store domain and check store email authentication.
square|Square|ecommerce|api|pull|AU/US/Global|3|https://developer.squareup.com/docs|Pull the merchant domain and check receipt email authentication.
lightspeed|Lightspeed|ecommerce|api|pull|Global|2|https://developers.lightspeedhq.com/|Pull the retailer domain and check email authentication.
wordpress|WordPress|website-builder|api|pull|Global|5|https://developer.wordpress.org/rest-api/|Pull the site domain, and show a one-tap DNS fix guide for site mail sent through WordPress plugins.
wix|Wix|website-builder|api|pull|Global|4|https://dev.wix.com/docs|Pull the site domain and give exact DNS steps for a Wix-connected domain.
squarespace|Squarespace|website-builder|api|pull|Global|4|https://developers.squarespace.com/|Pull the site domain and give exact DNS steps for a Squarespace-managed domain.
webflow|Webflow|website-builder|api|pull|Global|3|https://developers.webflow.com/|Pull the site domain and give exact DNS steps for a Webflow-hosted domain.
godaddy|GoDaddy|domain-dns|dns-connector|both|Global/AU|5|https://developer.godaddy.com/doc|Apply a reviewed SPF, DKIM or DMARC record change on a customer-approved tap.
au-registrars|VentraIP / Crazy Domains / Netregistry|domain-dns|native|push|AU|4||Show exact copy-paste DNS steps for the customer's registrar; no automatic change until a connector exists.
aws-route53|Amazon Route 53|domain-dns|dns-connector|both|Global|3|https://docs.aws.amazon.com/Route53/latest/APIReference/Welcome.html|Apply a reviewed DNS record change on a customer-approved tap.
gcp-cloud-dns|Google Cloud DNS|domain-dns|dns-connector|both|Global|3|https://cloud.google.com/dns/docs|Apply a reviewed DNS record change on a customer-approved tap.
aws|Amazon Web Services|cloud|siem-feed|push|Global|4|https://docs.aws.amazon.com/|Send findings to Security Hub or an SNS topic and stream events to S3 for the customer's own tooling.
azure|Microsoft Azure|cloud|siem-feed|push|Global|4|https://learn.microsoft.com/en-us/azure/|Stream findings to a Sentinel workspace through the log ingestion API.
gcp|Google Cloud Platform|cloud|siem-feed|push|Global|3|https://cloud.google.com/docs|Send findings to Pub/Sub or Cloud Logging for the customer's own tooling.
google-drive|Google Drive|storage|api|push|Global|5|https://developers.google.com/drive/api|Save the monthly PDF report to a shared client folder.
onedrive|Microsoft OneDrive|storage|api|push|Global|5|https://learn.microsoft.com/en-us/onedrive/developer/|Save the monthly PDF report to a shared client folder.
dropbox|Dropbox|storage|api|push|Global|4|https://www.dropbox.com/developers/documentation|Save the monthly PDF report to a shared client folder.
sharepoint|Microsoft SharePoint|storage|api|push|Global|4|https://learn.microsoft.com/en-us/sharepoint/dev/|Save reports to a document library and add a list item per open finding.
box|Box|storage|api|push|Global|2|https://developer.box.com/|Save the monthly PDF report to a shared client folder.
coalition|Coalition|cyber-insurance|api|push|US/AU/Global|3||Share a customer-approved posture report to support an underwriting or renewal conversation.
at-bay|At-Bay|cyber-insurance|webhook|push|US/Global|2||Share a customer-approved posture report to support an underwriting or renewal conversation.
cowbell|Cowbell|cyber-insurance|webhook|push|US/AU/Global|2||Share a customer-approved posture report to support an underwriting or renewal conversation.
resilience-insurance|Resilience|cyber-insurance|webhook|push|US/Global|1||Share a customer-approved posture report to support an underwriting or renewal conversation.
austbrokers|Austbrokers|insurance-broker|webhook|push|AU|3||Send a customer-approved posture report to the customer's broker as a PDF link.
steadfast|Steadfast|insurance-broker|webhook|push|AU|3||Send a customer-approved posture report to the customer's broker as a PDF link.
marsh|Marsh|insurance-broker|webhook|push|Global|1||Send a customer-approved posture report to the customer's broker as a PDF link.
webhook|Generic webhook|automation-platform|webhook|push|Global|5||Signed JSON events to any URL for anything not listed here.
mcp|TITANOS MCP agent door|automation-platform|mcp|both|Global|4|https://modelcontextprotocol.io/|Let a customer's AI agent list domains, read findings and start a scan. Applying a fix by agent is planned and not built; fixes stay one tap in the account.
`;
