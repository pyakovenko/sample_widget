declare namespace ZOHO {
  namespace CRM {
    namespace UI {
      function Resize(dimensions: {
        height: number;
        width: number;
      }): Promise<void>;
      namespace Popup {
        function closeReload(): Promise<void>;
      }
      function init(): Promise<void>;
    }
  }
}

interface Window {
  ZOHO: typeof ZOHO;
}
