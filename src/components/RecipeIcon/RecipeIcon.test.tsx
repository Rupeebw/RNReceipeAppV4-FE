import { render } from '@testing-library/react-native';
import React from 'react';

import { RecipeIcon } from './RecipeIcon';

describe('RecipeIcon', () => {
  it('renders correctly with default props', () => {
    const { getByTestId } = render(<RecipeIcon />);
    expect(getByTestId('recipe-icon')).toBeTruthy();
  });

  it('renders with custom size', () => {
    const { getByTestId } = render(<RecipeIcon size={150} />);
    expect(getByTestId('recipe-icon')).toBeTruthy();
  });

  it('renders with custom colors', () => {
    const { getByTestId } = render(
      <RecipeIcon 
        size={100} 
        color="#FF0000" 
        backgroundColor="#000000" 
      />
    );
    expect(getByTestId('recipe-icon')).toBeTruthy();
  });
}); 