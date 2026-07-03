type AccordionProps = {
  title: string;
  decideOnPress: boolean;
  children: React.ReactNode;
  navigateToLinks: () => void;
};