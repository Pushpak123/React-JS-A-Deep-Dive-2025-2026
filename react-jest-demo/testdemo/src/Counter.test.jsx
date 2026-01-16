import React from 'react';
import { render,screen,fireEvent } from '@testing-library/react';
import { Counter } from './components/Counter';
import userEvent from '@testing-library/user-event';

beforeEach(() =>{
    render(<Counter/>);
})
//getByText //getByTestId
//toBeBull //.not.toBeNull
test("Initial value of counter should be 0",()=>{
    // render(<Counter/>);
    // const counterEl = screen.getByText(0);
    const counterEl = screen.getByTestId("cnt");
    expect(counterEl).toBeInTheDocument();
    expect(counterEl).not.toBeNull();

});

//btn click test on fireEvent

test('on click,it should be increment counter by 1', () => { 
    // render(<Counter/>);
    const btnEl = screen.getByTestId('btn');
    const counterEl = screen.getByTestId('cnt');
    expect(counterEl.textContent).toBe('0');
    fireEvent.click(btnEl);
    expect(counterEl.textContent).toBe('1');
 });


 //btn click test on userEvent
 ////toBeBull //.not.toBeNull
 
test('on click,it should be increment counter by 1', () => { 
    // render(<Counter/>);
    const btnEl = screen.getByTestId('btn');
    const counterEl = screen.getByTestId('cnt');
    expect(counterEl.textContent).toBe('0');
    userEvent.click(btnEl);
    expect(counterEl.textContent).toBe('1');
 });


 //input text value=10

 test('input should have initial value 10', () => { 
    // render(<Counter/>);
    const inputEl = screen.getByTestId('input');
    expect(inputEl.value).toBe('10');
  })


//input value change as target value

test('entering value input to work', () => { 
    // render(<Counter/>);
    const inputEl = screen.getByTestId('input');
    fireEvent.change(inputEl,{
                    target:{
                        value:20
                    }
                }
    )
    expect(inputEl.value).toBe('20');
});

//snapshot
 
test("Snapshot test", () => {
  const { asFragment } = render(<Counter />);
  expect(asFragment()).toMatchSnapshot();
});