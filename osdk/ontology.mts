import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-5021 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVessel = defineObject({
  apiName: "Vessel",
  displayName: "Vessel",
  pluralDisplayName: "Vessels",
  description: "A registered passenger watercraft operating under ISIC Rev.5 5021 classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vesselName: str(),
    vesselType: str(),
    capacity: int(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVoyage = defineObject({
  apiName: "Voyage",
  displayName: "Voyage",
  pluralDisplayName: "Voyages",
  description: "A scheduled or executed passenger transport trip on a specific waterway.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    voyageCode: str(),
    departureTime: ts(),
    arrivalTime: ts(),
    waterway: str(),
    passengerCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRidershipLog = defineObject({
  apiName: "RidershipLog",
  displayName: "Ridership Log",
  pluralDisplayName: "Ridership Logs",
  description: "Data logging entry capturing passenger boarding and alighting events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    logTimestamp: ts(),
    boardingCount: int(),
    alightingCount: int(),
    stationCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceOrder = defineObject({
  apiName: "MaintenanceOrder",
  displayName: "Maintenance Order",
  pluralDisplayName: "Maintenance Orders",
  description: "Procurement coordination record for vessel maintenance with a registered contractor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderDate: ts(),
    contractorName: str(),
    estimatedCost: dbl(),
    isCompleted: bool(),
    dueDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "Flagged safety issue requiring investigation or corrective action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severity: int(),
    reportedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispatchPhase = defineObject({
  apiName: "DispatchPhase",
  displayName: "Dispatch Phase",
  pluralDisplayName: "Dispatch Phases",
  description: "A phase in the ferry dispatch superstep loop governed by the FerryDispatchGovernor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    superstepCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVesselOperatesVoyage = defineLink({
  apiName: "vesselOperatesVoyage",
  one: {
    object: objVessel,
    metadata: {
      apiName: "voyages",
      displayName: "voyages",
      pluralDisplayName: "voyages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVoyage,
    metadata: {
      apiName: "operatingVessel",
      displayName: "operatingVessel",
      pluralDisplayName: "operatingVessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVoyageHasRidershipLog = defineLink({
  apiName: "voyageHasRidershipLog",
  one: {
    object: objVoyage,
    metadata: {
      apiName: "ridershipLogs",
      displayName: "ridershipLogs",
      pluralDisplayName: "ridershipLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRidershipLog,
    metadata: {
      apiName: "voyage",
      displayName: "voyage",
      pluralDisplayName: "voyage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVesselHasMaintenanceOrder = defineLink({
  apiName: "vesselHasMaintenanceOrder",
  one: {
    object: objVessel,
    metadata: {
      apiName: "maintenanceOrders",
      displayName: "maintenanceOrders",
      pluralDisplayName: "maintenanceOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceOrder,
    metadata: {
      apiName: "servicedVessel",
      displayName: "servicedVessel",
      pluralDisplayName: "servicedVessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVoyageHasSafetyConcern = defineLink({
  apiName: "voyageHasSafetyConcern",
  one: {
    object: objVoyage,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcern,
    metadata: {
      apiName: "relatedVoyage",
      displayName: "relatedVoyage",
      pluralDisplayName: "relatedVoyage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchPhaseCoversVoyage = defineLink({
  apiName: "dispatchPhaseCoversVoyage",
  one: {
    object: objDispatchPhase,
    metadata: {
      apiName: "coveredVoyages",
      displayName: "coveredVoyages",
      pluralDisplayName: "coveredVoyages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVoyage,
    metadata: {
      apiName: "governingPhase",
      displayName: "governingPhase",
      pluralDisplayName: "governingPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterVessel = defineCreateObjectAction({
  objectType: objVessel,
  apiName: "register-vessel",
  displayName: "Register Vessel",
  description: "Registers a new passenger watercraft into the dispatch system with capacity and type classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vesselName: reqStr(),
    vesselType: reqStr(),
    capacity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleVoyage = defineCreateObjectAction({
  objectType: objVoyage,
  apiName: "schedule-voyage",
  displayName: "Schedule Voyage",
  description: "Creates a new scheduled voyage with departure/arrival times and waterway assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    voyageCode: reqStr(),
    departureTime: reqTs(),
    arrivalTime: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogRidershipEvent = defineCreateObjectAction({
  objectType: objRidershipLog,
  apiName: "log-ridership-event",
  displayName: "Log Ridership Event",
  description: "Records a boarding or alighting event against a voyage with passenger counts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    logTimestamp: reqTs(),
    boardingCount: reqInt(),
    alightingCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueMaintenanceOrder = defineCreateObjectAction({
  objectType: objMaintenanceOrder,
  apiName: "issue-maintenance-order",
  displayName: "Issue Maintenance Order",
  description: "Creates a maintenance procurement order linked to a vessel and registered contractor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderDate: reqTs(),
    contractorName: reqStr(),
    estimatedCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Raises a safety concern with severity classification for investigation and resolution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severity: reqInt(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceDispatchPhase = defineCreateObjectAction({
  objectType: objDispatchPhase,
  apiName: "advance-dispatch-phase",
  displayName: "Advance Dispatch Phase",
  description: "Transitions the FerryDispatchGovernor superstep loop to the next dispatch phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
