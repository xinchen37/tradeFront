import { useMemo } from 'react';

import Slider, { type SliderProps, SliderThumb } from '@mui/material/Slider';

import SliderHandler from '@/assets/icons/icon-slider-handler.svg?react';

function AirbnbThumbComponent(props: React.HTMLAttributes<unknown>) {
  const { children, ...other } = props;
  return (
    <SliderThumb {...other}>
      {children}
      <SliderHandler />
    </SliderThumb>
  );
}

export default function LeverageSlider(props: SliderProps) {
  const hasLabel = useMemo(() => {
    if (props.marks && Array.isArray(props.marks)) {
      return props.marks.some((i) => i.label);
    }
    return false;
  }, [props.marks]);

  return (
    <Slider
      {...props}
      size="small"
      slots={{ thumb: AirbnbThumbComponent }}
      sx={(t) => ({
        marginBottom: hasLabel ? '13px' : '0',
        paddingBlock: hasLabel ? '13px' : '19px',
        '& .MuiSlider-rail': {
          height: '0.5px',
          opacity: 1,
          bgcolor: t.palette.layer.main,
        },
        '& .MuiSlider-track': {
          height: '0.5px',
        },
        '& .MuiSlider-mark': {
          borderRadius: '0',
          height: '7px',
          width: '1px',
          bgcolor: t.palette.layer.main,
          '&.MuiSlider-markActive': {
            bgcolor: t.palette.primary.main,
          },
        },
        '& .MuiSlider-markLabel': {
          fontSize: '10px',
          lineHeight: 1.28,
          top: '26px',
          color: t.palette.text.disabled,
          '&.MuiSlider-markLabelActive': {
            color: t.palette.primary.main,
          },
        },
        '& .MuiSlider-thumb': {
          width: 10,
          height: 24,
          borderRadius: 0,
          bgcolor: 'transparent',
          boxShadow: 'none !important',
          '&::before': {
            boxShadow: 'none !important',
          },
          '&:hover, &.Mui-focusVisible, &.Mui-active': {
            boxShadow: 'none !important',
          },
        },
      })}
    />
  );
}
