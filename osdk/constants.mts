export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5021" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-502-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.inlandwatertransportdispatch" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5021" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ferry Dispatch Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for inland passenger water transport dispatch operations covering vessels, voyages, ridership, maintenance, and safety governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/inland-water-transport-dispatch-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Vessel": "entityId",
  "Voyage": "entityId",
  "RidershipLog": "entityId",
  "MaintenanceOrder": "entityId",
  "SafetyConcern": "entityId",
  "DispatchPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-vessel": {
    "objectType": "Vessel",
    "primaryKey": "entityId"
  },
  "schedule-voyage": {
    "objectType": "Voyage",
    "primaryKey": "entityId"
  },
  "log-ridership-event": {
    "objectType": "RidershipLog",
    "primaryKey": "entityId"
  },
  "issue-maintenance-order": {
    "objectType": "MaintenanceOrder",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "advance-dispatch-phase": {
    "objectType": "DispatchPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
