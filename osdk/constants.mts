export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3311" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-331-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.fabricatedmetalrepairops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3311" as const;
export const ONTOLOGY_DISPLAY_NAME = "Fabricated Metal Product Repair Shop Operations" as const;
export const ONTOLOGY_SUMMARY = "Coordination-only ontology for ISIC Rev.5 3311 repair-shop operations covering structural steel, storage tanks, boilers/pressure vessels and metal furniture, with proposal-only governance gates and no" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/fabricated-metal-repair-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RepairWorkOrder": "entityId",
  "MetalProductAsset": "entityId",
  "RepairProposal": "entityId",
  "SafetyGateRecord": "entityId",
  "OperatorIdentity": "entityId",
  "CoordinationLogEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "propose-repair-plan": {
    "objectType": "RepairProposal",
    "primaryKey": "entityId"
  },
  "evaluate-safety-gate": {
    "objectType": "SafetyGateRecord",
    "primaryKey": "entityId"
  },
  "schedule-repair-window": {
    "objectType": "RepairWorkOrder",
    "primaryKey": "entityId"
  },
  "register-operator-identity": {
    "objectType": "OperatorIdentity",
    "primaryKey": "entityId"
  },
  "log-coordination-event": {
    "objectType": "CoordinationLogEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
