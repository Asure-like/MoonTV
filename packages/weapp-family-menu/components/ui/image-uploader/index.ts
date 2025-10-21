Component({
  data: {
    preview: '',
  },
  methods: {
    chooseImage(this: any) {
      wx.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera'],
        success: (res: any) => {
          const path = res.tempFilePaths?.[0] || '';
          this.setData({ preview: path });
          this.triggerEvent('change', { path });
        },
      });
    },
  },
});
