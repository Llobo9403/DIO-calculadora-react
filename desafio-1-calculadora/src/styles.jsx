import styled from 'styled-components';

export const Container = styled.div`
    margin: 0;
    padding: 0;
    border: 0;
    width: 100%;
    height: 100vh;
    background-color: #cdcdcd;
    display: flex;
    justify-content: center;
    align-items: center;
`

export const Content = styled.div`
    background-color: #fff;
    width: 30%;
`

export const Row = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-direction: row;
`
export const Column = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-direction: column;
`