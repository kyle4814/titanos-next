# Sentinel setup for TITANOS events

Status: built and tested against a simulated Microsoft sign-in and ingestion endpoint only. Not yet run in a real Azure tenant, so TITANOS does not call this integration live.

1. Deploy `titanos-events.arm.json` into the resource group of your Log Analytics workspace. It creates the custom table `TitanosEvents_CL` and a data collection rule. Pass the resource id of a data collection endpoint you already have.
2. Copy the rule's immutable id (the deployment output `dataCollectionRuleImmutableId`, it starts with `dcr-`) and the endpoint's ingestion URL (it ends in `.ingest.monitor.azure.com`).
3. In Microsoft Entra, create an app registration and a client secret. On the data collection rule, give that app the role Monitoring Metrics Publisher.
4. In TITANOS, add a Sentinel destination: endpoint URL, rule immutable id, stream `Custom-TitanosEvents_CL`, your tenant id, the app's client id and the client secret.
5. Use the destination's test button. A test event of type `titanos.test` should appear in `TitanosEvents_CL` within a few minutes.

TITANOS sends only the rows described in the template. It never reads from your workspace.
