import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Vessel } from './Vessel.js';
import type { RidershipLog } from './RidershipLog.js';
import type { SafetyConcern } from './SafetyConcern.js';
import type { DispatchPhase } from './DispatchPhase.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace Voyage {
  export type PropertyKeys =
    | 'arrivalTime'
    | 'createdAt'
    | 'departureTime'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'passengerCount'
    | 'updatedAt'
    | 'validationDigest'
    | 'voyageCode'
    | 'waterway';

  export interface Links {
    readonly governingPhase: $SingleLinkAccessor<DispatchPhase>;
    readonly operatingVessel: $SingleLinkAccessor<Vessel>;
    readonly ridershipLogs: RidershipLog.ObjectSet;
    readonly safetyConcerns: SafetyConcern.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArrivalTime'
     */
    readonly arrivalTime: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DepartureTime'
     */
    readonly departureTime: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PassengerCount'
     */
    readonly passengerCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VoyageCode'
     */
    readonly voyageCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Waterway'
     */
    readonly waterway: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Voyage, Voyage.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Voyage.Props = keyof Voyage.Props,
  > = $Osdk.Instance<Voyage, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Voyage.Props = keyof Voyage.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Voyage extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Voyage';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Voyage.ObjectSet;
    props: Voyage.Props;
    linksType: Voyage.Links;
    strictProps: Voyage.StrictProps;
    requiredProps: 'entityId';
    apiName: 'Voyage';
    description: 'A scheduled or executed passenger transport trip on a specific waterway.';
    displayName: 'Voyage';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      governingPhase: $ObjectMetadata.Link<DispatchPhase, false>;
      operatingVessel: $ObjectMetadata.Link<Vessel, false>;
      ridershipLogs: $ObjectMetadata.Link<RidershipLog, true>;
      safetyConcerns: $ObjectMetadata.Link<SafetyConcern, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArrivalTime'
       */
      arrivalTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DepartureTime'
       */
      departureTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PassengerCount'
       */
      passengerCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VoyageCode'
       */
      voyageCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Waterway'
       */
      waterway: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.Voyage';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const Voyage = {
  type: 'object',
  apiName: 'Voyage',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Voyage',
  },
} satisfies Voyage & { internalDoNotUseMetadata: { rid: string } } as Voyage;
