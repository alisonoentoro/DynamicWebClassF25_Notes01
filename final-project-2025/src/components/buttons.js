import React from 'react'
import cx from 'classnames'


const Button = (props) => {
    const {primary, cancel, children, onClick, ...rest} = props

    const classes = cx(
        'flex items-center px-20 py-2 rounded-full',
        {
            'bg-stone-200 text-black opacity-75' : primary,
            'border border-red-500 text-red-600 rounded hover:bg-red-50' : cancel

        }
    )
    return (
    <button {...rest} className={classes} onClick={onClick}>
        {children}
    </button>
    )
}

export default Button
