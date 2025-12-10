import { type Theme, css } from '@mui/material/styles';

export default function genCustomCssUrl(theme: Theme) {
  const CustomCss = css`
    @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600;700&display=swap');
    body {
      font-family: ${theme.typography.fontFamily};
    }
    html.theme-dark {
      --tv-color-platform-background: ${theme.palette.background.default};
      --themed-color-bg-primary: ${theme.palette.background.default};
      --themed-color-pane-bg: ${theme.palette.background.default};
      --tv-color-toolbar-toggle-button-background-active: ${theme.palette.primary.main};
      --themed-color-tooltip-wizard-bg: ${theme.palette.layer.dark};
      --tv-color-toolbar-toggle-button-background-active-hover: ${theme.palette.primary.dark};
      --tv-color-item-active-text: ${theme.palette.primary.contrastText};
      --tv-color-toolbar-button-text: ${theme.palette.text.disabled};
      --tv-color-toolbar-button-text-active: ${theme.palette.secondary.main};
      --tv-color-toolbar-button-text-active-hover: ${theme.palette.primary.dark};
      --tv-color-popup-element-background-active: ${theme.palette.secondary.main};
      --themed-color-container-fill-primary-accent: ${theme.palette.primary.main};
      --themed-color-control-highlight-intent-primary: ${theme.palette.primary.main};
      --themed-color-container-fill-quaternary-inverse: ${theme.palette.primary.contrastText};
      --themed-color-container-fill-quinary-inverse: ${theme.palette.layer.dark};
      --themed-color-container-fill-primary-accent-semi-bold: ${theme.palette.primary.main};

      --themed-color-btn-black-primary-default-content: ${theme.palette.primary.contrastText};
      --themed-color-btn-black-primary-active-content: ${theme.palette.primary.contrastText};
      --themed-color-btn-black-primary-default-border: ${theme.palette.primary.main};
      --themed-color-btn-black-primary-active-border: ${theme.palette.primary.dark};
      --themed-color-btn-black-primary-hover-border: ${theme.palette.primary.dark};
      --themed-color-btn-black-primary-default-bg: ${theme.palette.primary.main};
      --themed-color-btn-black-primary-hover-bg: ${theme.palette.primary.dark};
      --themed-color-btn-black-primary-active-bg: ${theme.palette.primary.dark};

      --themed-color-btn-black-secondary-default-content: ${theme.palette.secondary.contrastText};
      --themed-color-btn-black-secondary-default-border: ${theme.palette.secondary.main};
      --themed-color-btn-black-secondary-hover-border: ${theme.palette.secondary.dark};
      --themed-color-btn-black-secondary-default-bg: ${theme.palette.secondary.main};
      --themed-color-btn-black-secondary-hover-bg: ${theme.palette.secondary.dark};

      --themed-color-btn-gray-secondary-default-content: ${theme.palette.secondary.contrastText};
      --themed-color-btn-gray-secondary-active-content: ${theme.palette.secondary.contrastText};
      --themed-color-btn-gray-secondary-hover-content: ${theme.palette.secondary.contrastText};
      --themed-color-btn-gray-secondary-default-border: ${theme.palette.secondary.main};
      --themed-color-btn-gray-secondary-hover-border: ${theme.palette.secondary.dark};
      --themed-color-btn-gray-secondary-active-border: ${theme.palette.secondary.dark};
      --themed-color-btn-gray-secondary-default-bg: ${theme.palette.secondary.main};
      --themed-color-btn-gray-secondary-hover-bg: ${theme.palette.secondary.dark};
      --themed-color-btn-gray-secondary-active-bg: ${theme.palette.secondary.dark};

      --themed-color-common-tooltip-text: ${theme.palette.secondary.main};
      --themed-color-common-tooltip-bg: ${theme.palette.layer.dark};
      --themed-color-background: ${theme.palette.layer.dark};

      --ui-lib-checkboxInput-color: ${theme.palette.primary.main};
      --themed-color-container-fill-primary-neutral-bold: ${theme.palette.primary.main};
      --themed-color-container-fill-primary-neutral-extra-bold: ${theme.palette.secondary.main};
      /* --themed-color-container-fill-quinary-inverse: ${theme.palette.primary.contrastText}; */

      --themed-color-spinner-bg: ${theme.palette.primary.main};
      --themed-color-ui-loading-indicator-bg: ${theme.palette.background.default};
      --tv-spinner-color: ${theme.palette.layer.main};

      .chart-widget__top--themed-dark .selected-l31H9iuA .buttons-l31H9iuA,
      .chart-widget__top--themed-dark
        .selected-l31H9iuA
        .buttons-l31H9iuA
        .button-l31H9iuA:not(:first-child),
      .chart-widget__top--themed-dark .selected-l31H9iuA .buttonsWrapper-l31H9iuA,
      .chart-widget__top--themed-dark .selected-l31H9iuA .titlesWrapper-l31H9iuA {
        border-color: ${theme.palette.primary.main};
      }
      .dialog-aRAWUDhF.shadowed-aRAWUDhF {
        box-shadow: none;
        border: 1px solid ${theme.palette.layer.main};
      }
      .dialog-aRAWUDhF.rounded-aRAWUDhF {
        border-radius: 16px;
      }
      .highlight-WDZ0PRNh {
        border-width: 1px;
      }
      .button-D4RPB3ZC {
        border-radius: 8px;
        min-width: 133px;
        &.small-D4RPB3ZC {
          height: 32px;
          .content-D4RPB3ZC {
            font-weight: 700;
          }
        }
      }
      .box-ywH2tsV_ {
        border-width: 2px;
      }
      .common-tooltip__hotkey-text-EJBD96zX {
        margin: 0px;
      }
      .common-tooltip__hotkey-text-EJBD96zX + .common-tooltip__hotkey-block-EJBD96zX {
        margin-left: 8px;
      }
      .common-tooltip__body-EJBD96zX {
        padding: 8px;
      }
      .common-tooltip__body-EJBD96zX {
        border-bottom-left-radius: 6px !important;
        border-top-left-radius: 6px !important;
        border-bottom-right-radius: 6px !important;
        border-top-right-radius: 6px !important;
      }

      button,
      label:has([type='checkbox']),
      .closeButton-zLVm6B4t,
      .control-bar__btn {
        cursor: pointer;
      }
      .input-RUSovanF {
        caret-color: ${theme.palette.primary.main};
      }
    }
  `;

  const CustomCssUrl = URL.createObjectURL(new Blob([CustomCss.styles], { type: 'text/css' }));
  return CustomCssUrl;
}
