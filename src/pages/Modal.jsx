
function MyModal() {

    return (
        <div className="p-4">
            <button
                className="btn btn-primary"
                data-bs-toggle="modal"
                data-bs-target="#myModal"
            >
                Open Modal
            </button>

            <div className="modal fade" id="myModal">
                <div className="modal-dialog">
                    <div className="modal-content">

                        <div className="modal-header">
                            <h5 className="modal-title">Demo Modal</h5>
                            <button
                                className="btn-close"
                                data-bs-dismiss="modal"
                            ></button>
                        </div>

                        <div className="modal-body">
                            Hello 👋 Đây là modal trong React
                        </div>

                        <div className="modal-footer">
                            <button
                                className="btn btn-secondary"
                                data-bs-dismiss="modal"
                            >
                                Close
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default MyModal;