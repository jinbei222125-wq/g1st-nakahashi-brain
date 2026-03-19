import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        company: resolve(__dirname, 'company.html'),
        recruit: resolve(__dirname, 'recruit.html'),
        blog: resolve(__dirname, 'blog.html'),
        creative: resolve(__dirname, 'service/creative.html'),
        engineering: resolve(__dirname, 'service/engineering.html'),
        recruitment: resolve(__dirname, 'service/recruitment.html'),
      },
    },
  },
});
