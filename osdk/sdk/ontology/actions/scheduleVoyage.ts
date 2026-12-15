import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleVoyage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    arrivalTime: {
      displayName: 'ArrivalTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    departureTime: {
      displayName: 'DepartureTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    passengerCount: {
      displayName: 'PassengerCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    voyageCode: {
      displayName: 'VoyageCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    waterway: {
      displayName: 'Waterway';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Creates a new scheduled voyage with departure/arrival times and waterway assignment.
   */
  export interface Params {
    readonly arrivalTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departureTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly passengerCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voyageCode: ActionParam.PrimitiveType<'string'>;

    readonly waterway?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new scheduled voyage with departure/arrival times and waterway assignment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleVoyage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleVoyage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new scheduled voyage with departure/arrival times and waterway assignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} arrivalTime
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} departureTime
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [passengerCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} voyageCode
 * @param {ActionParam.PrimitiveType<"string">} [waterway]
 */
export interface scheduleVoyage extends ActionDefinition<scheduleVoyage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleVoyage';
    description: 'Creates a new scheduled voyage with departure/arrival times and waterway assignment.';
    displayName: 'Schedule Voyage';
    modifiedEntities: {
      Voyage: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleVoyage.ParamsDefinition;
    rid: 'ri.action.schedule-voyage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-voyage';

    signatures: scheduleVoyage.Signatures;
  };
  apiName: 'scheduleVoyage';
  type: 'action';
  unsanitizedApiName: 'schedule-voyage';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleVoyage: scheduleVoyage = {
  apiName: 'scheduleVoyage',
  type: 'action',
  unsanitizedApiName: 'schedule-voyage',
  osdkMetadata: $osdkMetadata,
};
