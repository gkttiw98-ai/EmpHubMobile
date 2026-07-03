type Field = {
  label: string;
  value: string;
  index: number;
  key: string | number;
};

type ConfigType = {
  left: Field[];
  right: Field[];
};

interface FieldItem {
  link: string;
  state: string;
  sys_id: string;
  number: string;
  priority: string;
  redirectUrl: string;
  task_number: string;
  description: string;
  approvalState: string;
  sys_updated_on: string;
  task_created_by: string;
  assignment_group: string;
  short_description: string;
  approval_due_date: string;
  approval_updated_on: string;
  approval_created_on: string;
  taskShortDescription: string;
}
interface ReqInfoModalProps {
  item: FieldItem;
  modalTitle: string;
  selectedTab: number;
  onStatePress: () => void;
  onCrossIconPress: () => void;
  onButtonPress: (item) => void;
}

interface ApprovalTypes {
  index: number;
  action: { name: string };
}
