"use client"

import StarsInput from "@/components/form/stars-input"
import Select from "@/components/form/select"
import Textarea from "@/components/form/textarea"
import SubmitButton from "@/components/form/submit-button"

const PerfumeReviewForm = () => {
    const seasons = ["Spring", "Summer", "Fall", "Winter"]
    const timeOfDay = ["Day", "Evening"]
    const oneToFive = [1, 2, 3, 4, 5]

    return (
        <form>
            <label className="grid grid-cols-[1fr_6fr] gap-5 items-center py-5 border-t border-border">
                <p>
                    Overall
                </p>

                <StarsInput />
            </label>

            <label className="grid grid-cols-[1fr_6fr] gap-5 items-center py-5 border-t border-border">
                <p>
                    Season
                </p>

                <Select items={ seasons } />
            </label>

            <label className="grid grid-cols-[1fr_6fr] gap-5 items-center py-5 border-t border-border">
                <p>
                    Time of day
                </p>

                <Select items={ timeOfDay } />
            </label>

            <label className="grid grid-cols-[1fr_6fr] gap-5 items-center py-5 border-t border-border">
                <p>
                    Longevity
                </p>

                <Select items={ oneToFive } />
            </label>

            <label className="grid grid-cols-[1fr_6fr] gap-5 items-center py-5 border-t border-border">
                <p>
                    Projection
                </p>

                <Select items={ oneToFive } />
            </label>

            <label className="grid grid-cols-[1fr_6fr] gap-5 items-center py-5 border-t border-border">
                <p>
                    Comment (optional)
                </p>

                <Textarea placeholder="Your comment here..." />
            </label>

            <SubmitButton pendingText="Publishing review..." className="mt-2 ml-auto flex">
                Publish review
            </SubmitButton>
        </form>
    )
}

export default PerfumeReviewForm