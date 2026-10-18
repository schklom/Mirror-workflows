import { toast } from 'sonner';

import { apiService } from './apiService';
import { UserData } from './store';

export async function exportData(
  userData: UserData | null,
  setExportLoading: (isLoading: boolean) => void
) {
  if (!userData) {
    toast.error('Not logged in');
    return;
  }

  setExportLoading(true);

  try {
    const [locations, pictures, pushUrl] = await Promise.all([
      apiService().getLocations(),
      apiService().getPictures(),
      apiService().getPushUrl(),
    ]);

    let locationsCSV = 'Date,Provider,Battery,Latitude,Longitude,Accuracy,Altitude,Speed,Bearing\n';

    for (const locItem of locations) {
      const loc = locItem.item;
      const date = new Date(loc.time).toISOString();
      const accuracy = loc.accuracy || '';
      const altitude = loc.altitude || '';
      const speed = loc.speed || '';
      const bearing = loc.bearing || '';
      locationsCSV += `${date},${loc.provider},${loc.bat},${loc.lat},${loc.lon},${accuracy},${altitude},${speed},${bearing}\n`;
    }

    const generalInfo = {
      fmdId: userData.fmdId,
      pushUrl: pushUrl,
    };

    const JSZip = (await import('jszip')).default; // lazy-load
    const zip = new JSZip();
    zip.file('info.json', JSON.stringify(generalInfo));
    zip.file('locations.csv', locationsCSV);

    const picturesFolder = zip.folder('pictures');
    if (picturesFolder) {
      for (let i = 0; i < pictures.length; i++) {
        picturesFolder.file(`${i}.png`, pictures[i].item, { base64: true });
      }
    }

    const content = await zip.generateAsync({ type: 'blob' });

    const url = URL.createObjectURL(content);
    const link = document.createElement('a');
    link.href = url;
    link.download = `fmd-export-${new Date().toISOString().split('T')[0]}.zip`;
    link.click();
    URL.revokeObjectURL(url);
  } catch (error) {
    toast.error(error instanceof Error ? error.message : 'Export failed');
  }

  setExportLoading(false);
}
