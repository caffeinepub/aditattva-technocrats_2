import List "mo:core/List";
import Time "mo:core/Time";
import Text "mo:core/Text";

actor {
  type ContactSubmission = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    company : Text;
    inquiryType : Text;
    message : Text;
    timestamp : Int;
  };

  let submissions = List.empty<ContactSubmission>();
  var nextId = 0;

  public shared ({ caller }) func submitContactForm(
    name : Text,
    email : Text,
    phone : Text,
    company : Text,
    inquiryType : Text,
    message : Text,
  ) : async Nat {
    let submission : ContactSubmission = {
      id = nextId;
      name;
      email;
      phone;
      company;
      inquiryType;
      message;
      timestamp = Time.now();
    };
    submissions.add(submission);
    nextId += 1;
    submission.id;
  };

  public query ({ caller }) func getAllSubmissions() : async [ContactSubmission] {
    submissions.toArray();
  };
};
