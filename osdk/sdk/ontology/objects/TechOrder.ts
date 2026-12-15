import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ExportClassification } from './ExportClassification.js';
import type { CounterpartyDiligence } from './CounterpartyDiligence.js';
import type { DispatchRecord } from './DispatchRecord.js';
import type { InvoiceSettlement } from './InvoiceSettlement.js';
import type { GovernorDecision } from './GovernorDecision.js';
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

export namespace TechOrder {
  export type PropertyKeys =
    | 'counterpartyId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isElectronicDelivery'
    | 'orderNumber'
    | 'requestedDate'
    | 'totalAmount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly classifications: ExportClassification.ObjectSet;
    readonly diligenceRecords: CounterpartyDiligence.ObjectSet;
    readonly dispatchRecords: DispatchRecord.ObjectSet;
    readonly governorDecisions: GovernorDecision.ObjectSet;
    readonly settlements: InvoiceSettlement.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CounterpartyId'
     */
    readonly counterpartyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsElectronicDelivery'
     */
    readonly isElectronicDelivery: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderNumber'
     */
    readonly orderNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestedDate'
     */
    readonly requestedDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalAmount'
     */
    readonly totalAmount: $PropType['double'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TechOrder, TechOrder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TechOrder.Props = keyof TechOrder.Props,
  > = $Osdk.Instance<TechOrder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TechOrder.Props = keyof TechOrder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TechOrder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TechOrder';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TechOrder.ObjectSet;
    props: TechOrder.Props;
    linksType: TechOrder.Links;
    strictProps: TechOrder.StrictProps;
    requiredProps: 'entityId';
    apiName: 'TechOrder';
    description: 'An incoming purchase order for computers, peripheral equipment, or software from a counterparty.';
    displayName: 'Tech Order';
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
      classifications: $ObjectMetadata.Link<ExportClassification, true>;
      diligenceRecords: $ObjectMetadata.Link<CounterpartyDiligence, true>;
      dispatchRecords: $ObjectMetadata.Link<DispatchRecord, true>;
      governorDecisions: $ObjectMetadata.Link<GovernorDecision, true>;
      settlements: $ObjectMetadata.Link<InvoiceSettlement, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CounterpartyId'
       */
      counterpartyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsElectronicDelivery'
       */
      isElectronicDelivery: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderNumber'
       */
      orderNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestedDate'
       */
      requestedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalAmount'
       */
      totalAmount: $PropertyDef<'double', 'nullable', 'single'>;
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
    };
    rid: 'ri.TechOrder';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const TechOrder = {
  type: 'object',
  apiName: 'TechOrder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TechOrder',
  },
} satisfies TechOrder & { internalDoNotUseMetadata: { rid: string } } as TechOrder;
