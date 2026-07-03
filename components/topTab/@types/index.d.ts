interface TabItems { active: boolean; title: string }

interface TopTabProps {
    tabs: any;
    getCurrentTab: (index: number) => void;
}