import React from 'react'

const Header = () => {
    return (
        <>
            {/* HEADER */}
            <header className=" top-0 z-30 border-b border-black/10 bg-white/95 backdrop-blur">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => window.history.back()}
                            aria-label="Go back"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-xl hover:bg-background"
                        >
                            ←
                        </button>

                        <div>
                            <h1 className="text-lg font-bold sm:text-xl">
                                StudySync
                            </h1>
                            <p className="text-xs text-gray-500">
                                Upload Notes
                            </p>
                        </div>
                    </div>

                    <div className="hidden text-sm font-medium text-gray-600 sm:block">
                        Share knowledge. Help students grow.
                    </div>

                </div>
            </header>
        </>
    )
}
export default Header
