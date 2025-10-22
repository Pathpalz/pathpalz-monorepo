import React from 'react';

interface EmptyTableRowProps {
  colSpan: number;
  message?: string;
  className?: string;
}

const EmptyTableRow: React.FC<EmptyTableRowProps> = ({
  colSpan,
  message = 'No data found',
  className = 'not-available',
}) => {
  return (
    <tr>
      <td className={className} colSpan={colSpan}>
        {message}
      </td>
    </tr>
  );
};

export default EmptyTableRow;
