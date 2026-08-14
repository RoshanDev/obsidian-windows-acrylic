const { Notice, Platform, Plugin } = require("obsidian");

module.exports = class WindowsAcrylicBridge extends Plugin {
  async onload() {
    if (!Platform.isWin) {
      await this.writeStatus("unsupported-platform");
      return;
    }

    this.app.workspace.onLayoutReady(() => {
      void this.applyMaterial();
    });

    this.registerEvent(
      this.app.workspace.on("layout-change", () => this.scheduleApply()),
    );

    this.register(() => {
      if (this.applyTimer !== undefined) {
        window.clearTimeout(this.applyTimer);
      }
    });
  }

  scheduleApply() {
    if (this.applyTimer !== undefined) {
      window.clearTimeout(this.applyTimer);
    }

    this.applyTimer = window.setTimeout(() => {
      this.applyTimer = undefined;
      void this.applyMaterial();
    }, 250);
  }

  async applyMaterial() {
    const electronWindow = window.electronWindow;

    if (
      electronWindow === undefined ||
      typeof electronWindow.setBackgroundMaterial !== "function"
    ) {
      document.body.classList.add("windows-acrylic-unavailable");
      const changed = await this.writeStatus("api-unavailable");
      if (changed) {
        new Notice("Windows Acrylic Bridge: Electron backdrop API is unavailable.");
      }
      return;
    }

    try {
      await Promise.resolve(electronWindow.setBackgroundMaterial("acrylic"));
      document.documentElement.classList.add("windows-acrylic-active");
      document.body.classList.add("windows-acrylic-active");
      document.body.classList.remove("windows-acrylic-unavailable");
      await this.writeStatus("active");
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      document.body.classList.add("windows-acrylic-unavailable");
      const changed = await this.writeStatus("error", message);
      console.error("Windows Acrylic Bridge failed:", error);
      if (changed) {
        new Notice(`Windows Acrylic Bridge failed: ${message}`);
      }
    }
  }

  async writeStatus(status, error = null) {
    if (this.lastStatus === status && this.lastError === error) {
      return false;
    }

    this.lastStatus = status;
    this.lastError = error;
    await this.saveData({
      status,
      material: "acrylic",
      error,
      updatedAt: new Date().toISOString(),
    });
    return true;
  }

  onunload() {
    document.documentElement.classList.remove("windows-acrylic-active");
    document.body.classList.remove(
      "windows-acrylic-active",
      "windows-acrylic-unavailable",
    );

    const electronWindow = window.electronWindow;
    if (
      Platform.isWin &&
      electronWindow !== undefined &&
      typeof electronWindow.setBackgroundMaterial === "function"
    ) {
      try {
        electronWindow.setBackgroundMaterial("none");
      } catch (error) {
        console.error("Windows Acrylic Bridge cleanup failed:", error);
      }
    }
  }
};
