import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'

const LanguageButton = () => {
    const [isSpanish, setIsSpanish] = useState(true);
    const [t, i18n] = useTranslation('global');

    const setLanguage = (isTrue) => () => {
        setIsSpanish(isTrue)
        return isTrue ? i18n.changeLanguage('es') : i18n.changeLanguage('en')
    }
    //w-[6.75rem] my-6 nr:my-2.5 nr:ml-7 p-1.5
    //my-3
    return (
        <div className='flex flex-col nr:ml-7 mt-5 mb-7 nr:my-0'>
            <p className='mb-0.5 text-sm text-sky-500 font-medium'>{t('navbar.changeLanguage')}</p>
            <div onClick={setLanguage(!isSpanish)} className='w-[6.75rem] p-1.5 cursor-pointer rounded-md border border-gray-600 dark:bg-gray-900 flex flex-row gap-x-1.5 transition-all duration-250 ease-in'>
                <img src={
                    !isSpanish
                    ? "https://i.imgur.com/gLjWq9C.png" 
                    : "https://i.imgur.com/0gRyHSy.png"
                } width="35" className="final-flag" alt="Language"/>
                <p className='text-sm  dark:text-gray-300'>{t('navbar.language')}</p>
            </div>
        </div>
    )
}

export default LanguageButton