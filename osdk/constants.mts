export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4651" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-465-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.computersoftwarewholesale" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4651" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 4651 Computer & Software Wholesale Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tech-order intake, per-jurisdiction export-control classification, physical dispatch or electronic technology release, and invoice settlement for a computer-and-software wholesaler." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/computer-software-wholesale-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TechOrder": "entityId",
  "ExportClassification": "entityId",
  "CounterpartyDiligence": "entityId",
  "DispatchRecord": "entityId",
  "InvoiceSettlement": "entityId",
  "GovernorDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "intake-tech-order": {
    "objectType": "TechOrder",
    "primaryKey": "entityId"
  },
  "classify-export": {
    "objectType": "ExportClassification",
    "primaryKey": "entityId"
  },
  "screen-counterparty": {
    "objectType": "CounterpartyDiligence",
    "primaryKey": "entityId"
  },
  "dispatch-shipment": {
    "objectType": "DispatchRecord",
    "primaryKey": "entityId"
  },
  "settle-invoice": {
    "objectType": "InvoiceSettlement",
    "primaryKey": "entityId"
  },
  "render-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
