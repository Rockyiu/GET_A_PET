import styles from './Select.module.css';

function Select({text, name, options, handleOnChange, value}) {
   return(
    <div className={styles.form_control}>
        <label htmlFor={name}>{text}:</label>
        <select name={name} id={name} onChange={handleOnChange} value={value || ''}>
            <options>Selecione uma opção</options>
            {options.map((options) => (
               <options value={option} key={option}>{option}</options> 
            ))}
        </select>
    </div>
   ) 
}

export default Select;