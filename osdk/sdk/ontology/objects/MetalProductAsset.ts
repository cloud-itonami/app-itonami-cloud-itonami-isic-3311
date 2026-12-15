import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RepairWorkOrder } from './RepairWorkOrder.js';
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

export namespace MetalProductAsset {
  export type PropertyKeys =
    | 'assetTag'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPressureVessel'
    | 'lastInspectionDate'
    | 'materialGrade'
    | 'operatingHours'
    | 'productCategory'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveringWorkOrders: $SingleLinkAccessor<RepairWorkOrder>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssetTag'
     */
    readonly assetTag: $PropType['string'] | undefined;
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
     *   display name: 'IsPressureVessel'
     */
    readonly isPressureVessel: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInspectionDate'
     */
    readonly lastInspectionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaterialGrade'
     */
    readonly materialGrade: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatingHours'
     */
    readonly operatingHours: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductCategory'
     */
    readonly productCategory: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MetalProductAsset, MetalProductAsset.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MetalProductAsset.Props = keyof MetalProductAsset.Props,
  > = $Osdk.Instance<MetalProductAsset, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MetalProductAsset.Props = keyof MetalProductAsset.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MetalProductAsset extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MetalProductAsset';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MetalProductAsset.ObjectSet;
    props: MetalProductAsset.Props;
    linksType: MetalProductAsset.Links;
    strictProps: MetalProductAsset.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MetalProductAsset';
    description: 'A fabricated metal product under repair coordination -- structural steel member, storage tank, boiler/pressure vessel or metal furniture -- tracked as a coordination record only.';
    displayName: 'Fabricated Metal Product Asset';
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
      coveringWorkOrders: $ObjectMetadata.Link<RepairWorkOrder, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssetTag'
       */
      assetTag: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsPressureVessel'
       */
      isPressureVessel: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInspectionDate'
       */
      lastInspectionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaterialGrade'
       */
      materialGrade: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatingHours'
       */
      operatingHours: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductCategory'
       */
      productCategory: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MetalProductAsset';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MetalProductAsset = {
  type: 'object',
  apiName: 'MetalProductAsset',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MetalProductAsset',
  },
} satisfies MetalProductAsset & { internalDoNotUseMetadata: { rid: string } } as MetalProductAsset;
