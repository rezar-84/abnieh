import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        contact: resolve(__dirname, 'contact.html'),
        products: resolve(__dirname, 'products.html'),
        productDetails: resolve(__dirname, 'product-details.html'),
        services: resolve(__dirname, 'services.html'),
        serviceDetails: resolve(__dirname, 'service-details.html'),
        systems: resolve(__dirname, 'systems.html'),
        systemDetails: resolve(__dirname, 'system-details.html'),
        projects: resolve(__dirname, 'projects.html'),
        projectDetails: resolve(__dirname, 'project-details.html'),
      }
    }
  }
});
