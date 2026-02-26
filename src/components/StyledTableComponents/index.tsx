import Paper from '@mui/material/Paper';
import TableCell from '@mui/material/TableCell';
import { styled } from '@mui/material/styles';

const StyledPaper = styled(Paper)({
  backgroundImage: 'none',
  overflow: 'hidden',
  boxShadow: 'none',
});

const StyleThCell = styled(TableCell)((t) => ({
  ...t.theme.typography.body3,
  height: '40px',
  fontWeight: 500,
  paddingBlock: '0',
  color: t.theme.palette.text.disabled,
  borderBottom: 'none',
}));

const StyleTbCell = styled(TableCell)((t) => ({
  ...t.theme.typography.body2,
  height: '64px',
  fontWeight: 500,
  paddingBlock: '0',
  color: t.theme.palette.text.primary,
}));

export { StyledPaper, StyleThCell, StyleTbCell };
