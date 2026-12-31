import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        notifications: resolve(__dirname, "notifications.html"),
        profile: resolve(__dirname, "profile.html"),
        admins: resolve(__dirname, "admins/index.html"),
        blog: resolve(__dirname, "blog/index.html"),
        blogForm: resolve(__dirname, "blog/form.html"),
        necessity: resolve(__dirname, "necessity/index.html"),
        necessityForm: resolve(__dirname, "necessity/form.html"),
        rooms: resolve(__dirname, "rooms/index.html"),
        roomsForm: resolve(__dirname, "rooms/form.html"),
        equipment: resolve(__dirname, "equipment/index.html"),
        equipmentForm: resolve(__dirname, "equipment/form.html"),
        workPrograms: resolve(__dirname, "work-programs/index.html"),
        divisions: resolve(__dirname, "divisions/index.html"),
        divisionsForm: resolve(__dirname, "divisions/form.html"),
        accountManagement: resolve(__dirname, "account-management/index.html"),
      },
    },
  },
});
