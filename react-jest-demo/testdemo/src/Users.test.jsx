import React from 'react';
import { render,screen,fireEvent } from '@testing-library/react';
import { Users } from './components/Users';
import userEvent from '@testing-library/user-event';

test('checking data retrieval in list item', async() => { 
    render(<Users/>)
    const liEl = await screen.findAllByRole('listitem');
    expect(liEl).not.toHaveLength(0);
 });


 
 test('checking data retrieval in list item', async() => { 
    window.fetch = jest.fn();
    window.fetch.mockResolvedValueOnce({
        json:async() =>{
            return[{email:'abc@gmail.com',username:'abc'}]
        }
    })

    render(<Users/>)
    const liEl = await screen.findAllByRole('listitem');
    expect(liEl).not.toHaveLength(0);
 });