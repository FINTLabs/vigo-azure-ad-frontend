import React from 'react';
import { render } from '@testing-library/react';
import axios from 'axios';
import App from './App';

jest.mock('axios', () => ({ get: jest.fn() }));

test('loads and displays a user from the default county', async () => {
  axios.get.mockResolvedValue({
    status: 200,
    data: [{
      displayName: 'Ada Testesen',
      department: '34',
      userPrincipalName: 'ada@example.test',
      createdDateTime: '2024-01-02T08:00:00',
    }],
  });

  const { findByText, getByText } = render(<App />);

  expect(await findByText('Ada Testesen')).toBeInTheDocument();
  expect(getByText('02.01.2024 08:00:00')).toBeInTheDocument();
  expect(axios.get).toHaveBeenCalledWith('/api/user');
});
