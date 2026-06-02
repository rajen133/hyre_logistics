import { PageLinks } from "constant";
import { useAuthorization } from "hooks";
import { AccessPolicyEnum } from "interfaces";

export const HUME_POLICY = {
  readTemplates: AccessPolicyEnum.READ_HUME_TEMPLATES,
  manageTemplates: AccessPolicyEnum.MANAGE_HUME_TEMPLATES,
  readContactLists: AccessPolicyEnum.READ_HUME_CONTACT_LISTS,
  manageContactLists: AccessPolicyEnum.MANAGE_HUME_CONTACT_LISTS,
  readContacts: AccessPolicyEnum.READ_HUME_CONTACTS,
  manageContacts: AccessPolicyEnum.MANAGE_HUME_CONTACTS,
  readSegments: AccessPolicyEnum.READ_HUME_SEGMENTS,
  manageSegments: AccessPolicyEnum.MANAGE_HUME_SEGMENTS,
  readCampaigns: AccessPolicyEnum.READ_HUME_CAMPAIGNS,
  manageCampaigns: AccessPolicyEnum.MANAGE_HUME_CAMPAIGNS,
  readMessages: AccessPolicyEnum.READ_HUME_MESSAGES,
  manageMessages: AccessPolicyEnum.MANAGE_HUME_MESSAGES,
  readActionMappings: AccessPolicyEnum.READ_HUME_ACTION_MAPPINGS,
  manageActionMappings: AccessPolicyEnum.MANAGE_HUME_ACTION_MAPPINGS,
  readSenderAddresses: AccessPolicyEnum.READ_HUME_SENDER_ADDRESSES,
  manageSenderAddresses: AccessPolicyEnum.MANAGE_HUME_SENDER_ADDRESSES,
} as const;

export function useHumeAccess() {
  const { canAccessRequirement } = useAuthorization();

  const canReadTemplates = canAccessRequirement(HUME_POLICY.readTemplates);
  const canManageTemplates = canAccessRequirement(HUME_POLICY.manageTemplates);
  const canReadContactLists = canAccessRequirement(HUME_POLICY.readContactLists);
  const canManageContactLists = canAccessRequirement(HUME_POLICY.manageContactLists);
  const canReadContacts = canAccessRequirement(HUME_POLICY.readContacts);
  const canManageContacts = canAccessRequirement(HUME_POLICY.manageContacts);
  const canReadSegments = canAccessRequirement(HUME_POLICY.readSegments);
  const canManageSegments = canAccessRequirement(HUME_POLICY.manageSegments);
  const canReadCampaigns = canAccessRequirement(HUME_POLICY.readCampaigns);
  const canManageCampaigns = canAccessRequirement(HUME_POLICY.manageCampaigns);
  const canReadMessages = canAccessRequirement(HUME_POLICY.readMessages);
  const canManageMessages = canAccessRequirement(HUME_POLICY.manageMessages);
  const canReadActionMappings = canAccessRequirement(HUME_POLICY.readActionMappings);
  const canManageActionMappings = canAccessRequirement(HUME_POLICY.manageActionMappings);
  const canReadSenderAddresses = canAccessRequirement(HUME_POLICY.readSenderAddresses);
  const canManageSenderAddresses = canAccessRequirement(HUME_POLICY.manageSenderAddresses);

  const firstAccessibleRoute =
    (canReadCampaigns && PageLinks.hume.dashboard) ||
    (canReadContactLists && PageLinks.hume.contactLists) ||
    (canReadTemplates && PageLinks.hume.template) ||
    (canReadActionMappings && PageLinks.hume.actions) ||
    (canReadSenderAddresses && PageLinks.hume.senderAddress) ||
    (canReadMessages && PageLinks.hume.usage) ||
    null;

  return {
    canReadTemplates,
    canManageTemplates,
    canReadContactLists,
    canManageContactLists,
    canReadContacts,
    canManageContacts,
    canReadSegments,
    canManageSegments,
    canReadCampaigns,
    canManageCampaigns,
    canReadMessages,
    canManageMessages,
    canReadActionMappings,
    canManageActionMappings,
    canReadSenderAddresses,
    canManageSenderAddresses,
    canOpenSettings:
      canReadSenderAddresses || canManageSenderAddresses || canReadMessages || canManageMessages,
    firstAccessibleRoute,
  };
}
