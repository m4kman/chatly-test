export const EDITOR_DEFAULT_CLASSES =
  'docs-tiptap light text-primary placeholder:text-disabled placeholder:text-heading-xl placeholder:font-bold';

export const EDITOR_DEFAULT_STYLES =
  'border-radius: 1rem; overflow: hidden; outline-solid: none; background-color: #fff; color: #171717;';

export const EDITOR_BASE_STYLES =
  'border-radius: 1rem; overflow: visible; outline: none; background-color: #fff; color: #171717; width: 100%; max-width: 100%;';

export const ARROW_KEYS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];

export const PRINT_FRAME_STYLES = `
        @page {
          margin: 0;
          size: 210mm 297mm;
        }

        /* Cross-platform Font Mappings */
        @font-face {
          font-family: 'SimSun';
          src: local('SimSun'), local('Songti SC'), local('STSong'), local('Noto Serif SC');
        }
        @font-face {
          font-family: '宋体';
          src: local('SimSun'), local('Songti SC'), local('STSong'), local('Noto Serif SC');
        }
        @font-face {
          font-family: 'KaiTi';
          src: local('KaiTi'), local('Kaiti SC'), local('STKaiti');
        }
        @font-face {
          font-family: '楷体';
          src: local('KaiTi'), local('Kaiti SC'), local('STKaiti');
        }
        @font-face {
          font-family: 'Microsoft YaHei';
          src: local('Microsoft YaHei'), local('PingFang SC'), local('Heiti SC'), local('Noto Sans SC');
        }
        @font-face {
          font-family: '微软雅黑';
          src: local('Microsoft YaHei'), local('PingFang SC'), local('Heiti SC'), local('Noto Sans SC');
        }
        @font-face {
          font-family: 'SimHei';
          src: local('SimHei'), local('Heiti SC'), local('PingFang SC'), local('Noto Sans SC');
        }
        @font-face {
          font-family: '黑体';
          src: local('SimHei'), local('Heiti SC'), local('PingFang SC'), local('Noto Sans SC');
        }

        html, body {
          margin: 0;
          padding: 0;
          background: white;
          width: 100%;
          height: auto;
          box-sizing: border-box;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "SimSun", "宋体", "Microsoft YaHei", "微软雅黑", "PingFang SC", "Hiragino Sans GB", "Heiti SC";
        }

        *, *::before, *::after {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
          color-adjust: exact !important;
        }

        .docs-tiptap {
          width: 100% !important;
          max-width: none !important;
          margin: 0 !important;
          padding: 0 !important;
          border: none !important;
          border-radius: 0 !important;
          box-shadow: none !important;
          background: transparent !important;
        }

        p, li, div {
          break-inside: avoid;
        }
        
        h1, h2, h3, h4, h5, h6 {
          break-after: avoid; 
          break-inside: avoid;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          break-inside: auto;
        }
        
        tr {
          break-inside: avoid;
          break-after: auto;
        }

        img {
          max-width: 100%;
          height: auto;
          break-inside: avoid;
        }
        
        .no-print {
          display: none !important;
        }
      `;
