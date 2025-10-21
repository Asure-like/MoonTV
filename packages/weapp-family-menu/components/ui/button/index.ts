Component({
  properties: {
    variant: {
      type: String,
      value: 'primary',
    },
  },
  methods: {
    onTap(this: any, e: any) {
      this.triggerEvent('tap', e);
    },
  },
});
