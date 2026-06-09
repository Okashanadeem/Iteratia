import { Separator } from '@/components/ui/separator';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium">Settings</h3>
        <p className="text-sm text-muted-foreground">
          Manage your application preferences.
        </p>
      </div>
      <Separator />
      <div className="flex flex-col gap-4 text-muted-foreground text-sm">
        <p>Global settings configuration will be implemented here in a future update.</p>
        <p>Currently, settings are managed per-project.</p>
      </div>
    </div>
  );
}
