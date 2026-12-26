export type Contract = {
  exports: {
    render: (container: HTMLElement, props: Record<string, unknown>) => () => void;
  };
};
