import React from 'react'

function Form() {
    return (
        <div class="px-5 mb-3">
            <h1>Example form</h1>
            <form>
                <div class="mb-3">
                    <label for="inputName" class="form-label">Full name:</label>
                    <input type="text" id="inputName" class="form-control w-50" aria-describedby="nameHelpBlock" required />
                    <div id="nameHelpBlock" class="form-text">
                        Enter your full name.
                    </div>
                </div>
                <div class="mb-3">
                    <label for="inputEmail" class="form-label">Email:</label>
                    <input type="email" id="inputEmail" class="form-control w-50" aria-describedby="emailHelpBlock" required />
                    <div id="emailHelpBlock" class="form-text">
                        Enter your email.
                    </div>
                    
                </div>
                <div class="mb-3">
                    <label for="inputAddress" class="form-label">Address:</label>
                    <input type="text" id="inputAddress" class="form-control w-50" aria-describedby="addressHelpBlock" required />
                    <div id="addressHelpBlock" class="form-text">
                        Enter your address.
                    </div>
                </div>
                <div class="row mb-3">
                    <div class="col-auto">
                        <label>From</label>
                        <select class="form-select" aria-label="Default select example">
                            <option selected>Da Nang</option>
                            <option value="1">Ha Noi</option>
                            <option value="2">Ho Chi Minh City</option>
                            <option value="3">Hue</option>
                        </select>
                    </div>
                    <div class="col-auto">
                        <label>To</label>
                        <select class="form-select" aria-label="Default select example">
                            <option selected>Ha Noi</option>
                            <option value="1">Da Nang</option>
                            <option value="2">Ho Chi Minh City</option>
                            <option value="3">Hue</option>
                        </select>
                    </div>
                </div>
                <div class="mb-3">
                    <label>Beverage</label>
                    <div class="form-check">
                        <input class="form-check-input" type="checkbox" value="" id="checkDefault" />
                        <label class="form-check-label" for="checkDefault">
                            Alcohol
                        </label>
                    </div>
                    <div class="form-check">
                        <input class="form-check-input" type="checkbox" value="" id="checkChecked" />
                        <label class="form-check-label" for="checkChecked">
                            Tea
                        </label>
                    </div>
                </div>
                <button type="submit" class="btn btn-primary">Submit</button>
            </form>
        </div>
    )
}

export default Form